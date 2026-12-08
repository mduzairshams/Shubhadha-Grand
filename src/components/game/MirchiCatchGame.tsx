import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';

const HIGH_SCORE_KEY = 'sg_mirchi_high_score_v1';

type GameState = 'intro' | 'playing' | 'paused' | 'gameover';

type ItemKind =
  | 'green_chilli'
  | 'chicken_biryani'
  | 'veg_biryani'
  | 'chicken_fried_rice'
  | 'veg_fried_rice'
  | 'chicken_65'
  | 'french_fries'
  | 'manchurian'
  | 'kebabs'
  | 'golden_special'
  | 'red_chilli';

interface ItemSpec {
  kind: ItemKind;
  label: string;
  points: number;
  weight: number;
  speedMult: number;
}

const POSITIVE_ITEMS: ItemSpec[] = [
  { kind: 'green_chilli', label: 'Green Chilli', points: 10, weight: 22, speedMult: 1.0 },
  { kind: 'chicken_biryani', label: 'Chicken Biryani', points: 20, weight: 10, speedMult: 1.08 },
  { kind: 'veg_biryani', label: 'Veg Biryani', points: 15, weight: 11, speedMult: 0.98 },
  { kind: 'chicken_fried_rice', label: 'Chicken Fried Rice', points: 20, weight: 9, speedMult: 1.06 },
  { kind: 'veg_fried_rice', label: 'Veg Fried Rice', points: 15, weight: 10, speedMult: 0.96 },
  { kind: 'chicken_65', label: 'Chicken 65', points: 15, weight: 11, speedMult: 1.04 },
  { kind: 'french_fries', label: 'French Fries', points: 10, weight: 12, speedMult: 0.94 },
  { kind: 'manchurian', label: 'Manchurian', points: 15, weight: 10, speedMult: 1.0 },
  { kind: 'kebabs', label: 'Kebabs', points: 20, weight: 9, speedMult: 1.1 },
  { kind: 'golden_special', label: 'Golden Special', points: 50, weight: 5, speedMult: 1.22 },
];

const TOTAL_POSITIVE_WEIGHT = POSITIVE_ITEMS.reduce((s, i) => s + i.weight, 0);

function pickPositiveItem(): ItemSpec {
  let r = Math.random() * TOTAL_POSITIVE_WEIGHT;
  for (const item of POSITIVE_ITEMS) {
    r -= item.weight;
    if (r <= 0) return item;
  }
  return POSITIVE_ITEMS[0];
}

interface FallingItem {
  x: number;
  y: number;
  vy: number;
  vx: number;
  kind: ItemKind;
  label: string;
  points: number;
  radius: number;
  rotation: number;
  rotSpeed: number;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
}

interface MirchiCatchGameProps {
  orderId?: string | null;
}

function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(HIGH_SCORE_KEY);
    const parsed = raw ? parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  } catch {
    return 0;
  }
}

function saveHighScore(score: number) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // ignore storage errors
  }
}

function playGameSound(
  type: 'catch' | 'golden' | 'gameover',
  muted: boolean
) {
  if (muted) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (type === 'catch') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } else if (type === 'golden') {
      [784, 1046.5].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.07);
        gain.gain.setValueAtTime(0.08, now + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.07);
        osc.stop(now + i * 0.07 + 0.2);
      });
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.35);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  } catch {
    // ignore audio restrictions
  }
}

function drawChilliShape(
  ctx: CanvasRenderingContext2D,
  variant: 'green' | 'red' | 'golden'
) {
  if (variant === 'golden') {
    ctx.shadowColor = 'rgba(196, 154, 82, 0.85)';
    ctx.shadowBlur = 14;
  } else if (variant === 'red') {
    ctx.shadowColor = 'rgba(220, 38, 38, 0.55)';
    ctx.shadowBlur = 12;
  }

  // Stem
  ctx.beginPath();
  ctx.moveTo(0, -14);
  ctx.quadraticCurveTo(4, -21, 9, -20);
  ctx.strokeStyle = variant === 'red' ? '#15803D' : '#166534';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Body
  ctx.beginPath();
  ctx.moveTo(-4, -14);
  ctx.bezierCurveTo(-11, -4, -9, 10, 2, 18);
  ctx.bezierCurveTo(7, 10, 8, -4, 4, -14);
  ctx.closePath();

  const grad = ctx.createLinearGradient(-8, -14, 8, 18);
  if (variant === 'red') {
    grad.addColorStop(0, '#EF4444');
    grad.addColorStop(1, '#991B1B');
  } else if (variant === 'golden') {
    grad.addColorStop(0, '#FDE047');
    grad.addColorStop(1, '#CA8A04');
  } else {
    grad.addColorStop(0, '#4ADE80');
    grad.addColorStop(1, '#15803D');
  }
  ctx.fillStyle = grad;
  ctx.fill();

  // Shine
  ctx.beginPath();
  ctx.moveTo(-2, -10);
  ctx.quadraticCurveTo(-5, 0, -1, 10);
  ctx.strokeStyle = 'rgba(255,255,255,0.45)';
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function drawFallingItem(ctx: CanvasRenderingContext2D, item: FallingItem) {
  ctx.save();
  ctx.translate(item.x, item.y);

  if (item.kind === 'red_chilli') {
    // Danger ring to make red chilli unmistakably distinct
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(254, 226, 226, 0.9)';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#DC2626';
    ctx.stroke();
    ctx.rotate(item.rotation);
    drawChilliShape(ctx, 'red');
    ctx.restore();
    return;
  }

  if (item.kind === 'green_chilli') {
    ctx.rotate(item.rotation);
    drawChilliShape(ctx, 'green');
    ctx.restore();
    return;
  }

  if (item.kind === 'golden_special') {
    // Starburst golden halo
    ctx.beginPath();
    ctx.arc(0, 0, 21, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(254, 249, 195, 0.95)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#C49A52';
    ctx.stroke();
    ctx.rotate(item.rotation);
    drawChilliShape(ctx, 'golden');
    ctx.restore();
    return;
  }

  // Food Dish Token Medallion for restaurant dishes
  ctx.rotate(item.rotation * 0.35);
  ctx.beginPath();
  ctx.arc(0, 0, 20, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#C49A52';
  ctx.stroke();

  if (item.kind === 'chicken_biryani' || item.kind === 'veg_biryani') {
    // Brass handi / biryani bowl
    ctx.fillStyle = item.kind === 'chicken_biryani' ? '#B45309' : '#15803D';
    ctx.beginPath();
    ctx.arc(0, 3, 12, 0, Math.PI);
    ctx.fill();
    // Saffron rice mound
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.ellipse(0, 2, 11, 5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    // Garnish dots
    ctx.fillStyle = item.kind === 'chicken_biryani' ? '#991B1B' : '#16A34A';
    ctx.beginPath();
    ctx.arc(-4, 0, 2, 0, Math.PI * 2);
    ctx.arc(4, -1, 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (
    item.kind === 'chicken_fried_rice' ||
    item.kind === 'veg_fried_rice'
  ) {
    // Wok bowl + chopsticks
    ctx.fillStyle = '#171717';
    ctx.beginPath();
    ctx.arc(0, 4, 11, 0, Math.PI);
    ctx.fill();
    ctx.fillStyle =
      item.kind === 'chicken_fried_rice' ? '#F59E0B' : '#FDE68A';
    ctx.beginPath();
    ctx.ellipse(0, 3, 10, 4.5, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#651F2B';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(8, -11);
    ctx.moveTo(0, -1);
    ctx.lineTo(11, -8);
    ctx.stroke();
  } else if (item.kind === 'chicken_65') {
    // Fiery crispy chicken bites + curry leaf
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(-5, 3, 5, 0, Math.PI * 2);
    ctx.arc(5, 3, 5, 0, Math.PI * 2);
    ctx.arc(0, -4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.ellipse(6, -6, 3.5, 1.8, -0.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (item.kind === 'french_fries') {
    // Fries cup
    ctx.fillStyle = '#FACC15';
    [-6, -2, 2, 6].forEach((fx, idx) => {
      ctx.fillRect(fx - 1.5, -10 + (idx % 2) * 2, 3, 12);
    });
    ctx.fillStyle = '#651F2B';
    ctx.beginPath();
    ctx.moveTo(-9, -1);
    ctx.lineTo(9, -1);
    ctx.lineTo(7, 11);
    ctx.lineTo(-7, 11);
    ctx.closePath();
    ctx.fill();
  } else if (item.kind === 'manchurian') {
    // Glazed Manchurian dumplings in bowl
    ctx.fillStyle = '#78350F';
    ctx.beginPath();
    ctx.arc(-5, 2, 4.5, 0, Math.PI * 2);
    ctx.arc(5, 2, 4.5, 0, Math.PI * 2);
    ctx.arc(0, -4, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(-1, -9, 2, 3);
  } else if (item.kind === 'kebabs') {
    // Skewer with charred kebab cubes
    ctx.strokeStyle = '#57534E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 10);
    ctx.lineTo(10, -10);
    ctx.stroke();
    ctx.fillStyle = '#9A3412';
    ctx.fillRect(-7, 1, 6, 6);
    ctx.fillRect(-1, -5, 6, 6);
  }

  ctx.restore();
}

function drawBasket(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number
) {
  ctx.save();
  const halfW = width / 2;

  ctx.fillStyle = 'rgba(23, 23, 23, 0.14)';
  ctx.beginPath();
  ctx.ellipse(x, y + height / 2 + 5, halfW * 0.85, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x - halfW, y - height / 2);
  ctx.lineTo(x + halfW, y - height / 2);
  ctx.lineTo(x + halfW * 0.78, y + height / 2);
  ctx.lineTo(x - halfW * 0.78, y + height / 2);
  ctx.closePath();

  const grad = ctx.createLinearGradient(x, y - height / 2, x, y + height / 2);
  grad.addColorStop(0, '#651F2B');
  grad.addColorStop(1, '#171717');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#C49A52';
  ctx.stroke();

  ctx.beginPath();
  ctx.roundRect(x - halfW - 3, y - height / 2 - 4, width + 6, 8, 4);
  ctx.fillStyle = '#C49A52';
  ctx.fill();

  ctx.restore();
}

export const MirchiCatchGame: React.FC<MirchiCatchGameProps> = ({ orderId }) => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => loadHighScore());
  const [itemsCollected, setItemsCollected] = useState(0);
  const [level, setLevel] = useState(1);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [muted, setMuted] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef<GameState>('intro');
  const scoreRef = useRef(0);
  const highScoreRef = useRef(highScore);
  const collectedRef = useRef(0);
  const levelRef = useRef(1);
  const mutedRef = useRef(false);

  const basketXRef = useRef(0.5);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const itemsRef = useRef<FallingItem[]>([]);
  const popupsRef = useRef<FloatingText[]>([]);
  const spawnTimerRef = useRef(0);
  const lastFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = container.clientWidth;
    const height = container.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [syncCanvasSize]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && stateRef.current === 'playing') {
        setGameState('paused');
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  const resetSimulation = useCallback(() => {
    scoreRef.current = 0;
    collectedRef.current = 0;
    levelRef.current = 1;
    basketXRef.current = 0.5;
    itemsRef.current = [];
    popupsRef.current = [];
    spawnTimerRef.current = 0.25;
    setScore(0);
    setItemsCollected(0);
    setLevel(1);
    setIsNewRecord(false);
  }, []);

  const startGame = () => {
    resetSimulation();
    setGameState('playing');
  };

  const renderFrame = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
    bgGrad.addColorStop(0, '#FAF7F0');
    bgGrad.addColorStop(1, '#F2E9D8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = 'rgba(196, 154, 82, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height - 38);
    ctx.lineTo(width, height - 38);
    ctx.stroke();

    for (const item of itemsRef.current) {
      drawFallingItem(ctx, item);
    }

    const basketWidth = Math.min(100, Math.max(74, width * 0.22));
    const basketHeight = 26;
    const basketX = Math.max(
      basketWidth / 2 + 8,
      Math.min(width - basketWidth / 2 - 8, basketXRef.current * width)
    );
    const basketY = height - 34;
    drawBasket(ctx, basketX, basketY, basketWidth, basketHeight);

    for (const p of popupsRef.current) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.font = '700 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = p.color;
      ctx.textAlign = 'center';
      ctx.fillText(p.text, p.x, p.y);
      ctx.restore();
    }
  }, []);

  useEffect(() => {
    if (gameState !== 'playing') {
      renderFrame();
      return;
    }

    lastFrameRef.current = performance.now();

    const step = (now: number) => {
      if (stateRef.current !== 'playing') return;

      const dt = Math.min((now - lastFrameRef.current) / 1000, 0.05);
      lastFrameRef.current = now;

      const container = containerRef.current;
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      const keySpeed = 0.85;
      if (keysRef.current.left) {
        basketXRef.current = Math.max(0.08, basketXRef.current - keySpeed * dt);
      }
      if (keysRef.current.right) {
        basketXRef.current = Math.min(0.92, basketXRef.current + keySpeed * dt);
      }

      const currentLevel = 1 + Math.floor(scoreRef.current / 90);
      if (currentLevel !== levelRef.current) {
        levelRef.current = currentLevel;
        setLevel(currentLevel);
      }

      spawnTimerRef.current -= dt;
      if (spawnTimerRef.current <= 0) {
        const spawnInterval = Math.max(0.32, 0.9 - currentLevel * 0.05);
        spawnTimerRef.current = spawnInterval * (0.85 + Math.random() * 0.3);

        const redChance = Math.min(0.32, 0.16 + currentLevel * 0.015);
        const isRed = Math.random() < redChance;
        const spec = isRed ? null : pickPositiveItem();

        const kind: ItemKind = isRed ? 'red_chilli' : spec!.kind;
        const label = isRed ? 'Red Chilli' : spec!.label;
        const points = isRed ? 0 : spec!.points;
        const speedMult = isRed ? 1.05 : spec!.speedMult;

        let candidateX = 28 + Math.random() * (width - 56);
        const topItems = itemsRef.current.filter((c) => c.y < 75);
        for (let attempt = 0; attempt < 4; attempt++) {
          const tooCloseOpposite = topItems.some(
            (c) =>
              Math.abs(c.x - candidateX) < 54 &&
              (c.kind === 'red_chilli') !== (kind === 'red_chilli')
          );
          if (!tooCloseOpposite) break;
          candidateX = 28 + Math.random() * (width - 56);
        }

        const baseSpeed = (140 + currentLevel * 20) * speedMult;
        itemsRef.current.push({
          x: candidateX,
          y: -24,
          vy: baseSpeed + Math.random() * 50,
          vx: (Math.random() - 0.5) * 18,
          kind,
          label,
          points,
          radius: 19,
          rotation: (Math.random() - 0.5) * 0.45,
          rotSpeed: (Math.random() - 0.5) * 1.4,
        });
      }

      const basketWidth = Math.min(100, Math.max(74, width * 0.22));
      const basketHeight = 26;
      const basketX = Math.max(
        basketWidth / 2 + 8,
        Math.min(width - basketWidth / 2 - 8, basketXRef.current * width)
      );
      const basketY = height - 34;

      const surviving: FallingItem[] = [];
      for (const item of itemsRef.current) {
        item.x += item.vx * dt;
        item.y += item.vy * dt;
        item.rotation += item.rotSpeed * dt;

        if (item.x < 22) {
          item.x = 22;
          item.vx = Math.abs(item.vx);
        } else if (item.x > width - 22) {
          item.x = width - 22;
          item.vx = -Math.abs(item.vx);
        }

        const hitX = Math.abs(item.x - basketX) <= basketWidth / 2 + 8;
        const hitY =
          item.y + item.radius >= basketY - basketHeight / 2 - 4 &&
          item.y - item.radius <= basketY + basketHeight / 2;

        if (hitX && hitY) {
          if (item.kind === 'red_chilli') {
            playGameSound('gameover', mutedRef.current);
            if (scoreRef.current > highScoreRef.current) {
              highScoreRef.current = scoreRef.current;
              saveHighScore(scoreRef.current);
              setHighScore(scoreRef.current);
              setIsNewRecord(true);
            }
            stateRef.current = 'gameover';
            setGameState('gameover');
            renderFrame();
            return;
          }

          scoreRef.current += item.points;
          setScore(scoreRef.current);

          collectedRef.current += 1;
          setItemsCollected(collectedRef.current);

          if (scoreRef.current > highScoreRef.current) {
            highScoreRef.current = scoreRef.current;
            saveHighScore(scoreRef.current);
            setHighScore(scoreRef.current);
            setIsNewRecord(true);
          }

          playGameSound(
            item.kind === 'golden_special' ? 'golden' : 'catch',
            mutedRef.current
          );

          popupsRef.current.push({
            x: Math.max(48, Math.min(width - 48, item.x)),
            y: basketY - 24,
            text: `+${item.points} ${item.label}`,
            color:
              item.kind === 'golden_special' ? '#A67E38' : '#15803D',
            alpha: 1,
          });
          continue;
        }

        if (item.y < height + 34) {
          surviving.push(item);
        }
      }
      itemsRef.current = surviving;

      popupsRef.current = popupsRef.current
        .map((p) => ({ ...p, y: p.y - 40 * dt, alpha: p.alpha - 1.4 * dt }))
        .filter((p) => p.alpha > 0);

      renderFrame();
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [gameState, renderFrame]);

  const handlePointerMove = (clientX: number) => {
    if (gameState !== 'playing' || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const norm = (clientX - rect.left) / rect.width;
    basketXRef.current = Math.max(0.08, Math.min(0.92, norm));
  };

  return (
    <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-[#C49A52]/40 bg-white shadow-xl">
      {/* TOP BAR */}
      <div className="bg-[#171717] px-3.5 py-3 text-white sm:px-6 sm:py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-[10px] font-semibold tracking-widest text-[#C49A52] uppercase">
              Shubhadha Grand Arcade
            </p>
            <h2 className="truncate font-serif text-lg font-bold leading-tight sm:text-2xl">
              Mirchi Catch Challenge 🌶️
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-1 text-right sm:px-3 sm:py-1.5">
              <p className="text-[9px] text-white/65 uppercase sm:text-[10px]">
                Score
              </p>
              <p className="text-xs font-bold text-[#C49A52] sm:text-sm">
                {score}
              </p>
            </div>
            <div className="rounded-xl border border-[#C49A52]/40 bg-[#C49A52]/15 px-2.5 py-1 text-right sm:px-3 sm:py-1.5">
              <p className="text-[9px] text-[#C49A52] uppercase sm:text-[10px]">
                Best
              </p>
              <p className="text-xs font-bold text-white sm:text-sm">
                {highScore}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2 text-[11px] text-white/75">
          <span>
            Dishes Caught:{' '}
            <strong className="text-emerald-400">{itemsCollected}</strong>
          </span>
          <span>
            Difficulty:{' '}
            <strong className="text-[#C49A52]">Level {level}</strong>
          </span>
        </div>
      </div>

      {/* CENTER PLAYABLE ARENA */}
      <div
        ref={containerRef}
        onMouseMove={(e) => handlePointerMove(e.clientX)}
        onTouchStart={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointerMove(e.touches[0].clientX);
        }}
        className="relative h-[min(62dvh,440px)] min-h-[300px] w-full touch-none select-none overflow-hidden bg-[#FAF7F0]"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />

        {/* A. INTRO SCREEN */}
        {gameState === 'intro' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-[#FAF7F0]/95 p-4 text-center backdrop-blur-xs sm:p-6 animate-fade-in">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#651F2B] text-white shadow-md sm:h-14 sm:w-14">
              <Flame className="h-6 w-6 text-[#C49A52] sm:h-7 sm:w-7" />
            </div>
            <h3 className="mt-3 font-serif text-2xl font-bold text-[#171717] sm:text-3xl">
              Mirchi Catch Challenge
            </h3>
            <p className="mt-0.5 text-[11px] font-semibold tracking-wider text-[#A67E38] uppercase">
              How long can you survive the spice?
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C49A52]/40 bg-white px-3.5 py-1 text-xs font-bold text-[#171717] shadow-xs">
              <Trophy className="h-3.5 w-3.5 text-[#C49A52]" />
              Personal Best: {highScore}
            </div>

            <div className="mt-4 grid w-full max-w-sm grid-cols-2 gap-1.5 rounded-2xl border border-[#171717]/8 bg-white p-3 text-left text-[11px] text-[#6B6661] sm:text-xs">
              <p>🌶️ Green Chilli: <strong className="text-[#171717]">+10</strong></p>
              <p>🍟 French Fries: <strong className="text-[#171717]">+10</strong></p>
              <p>🍛 Veg Biryani: <strong className="text-[#171717]">+15</strong></p>
              <p>🍚 Veg Fried Rice: <strong className="text-[#171717]">+15</strong></p>
              <p>🍗 Chicken 65: <strong className="text-[#171717]">+15</strong></p>
              <p>🥟 Manchurian: <strong className="text-[#171717]">+15</strong></p>
              <p>🍚 Chicken Biryani: <strong className="text-[#171717]">+20</strong></p>
              <p>🍜 Chicken Rice: <strong className="text-[#171717]">+20</strong></p>
              <p>🍢 Kebabs: <strong className="text-[#171717]">+20</strong></p>
              <p>⭐ Golden Special: <strong className="text-[#A67E38]">+50</strong></p>
              <p className="col-span-2 border-t border-neutral-100 pt-1.5 text-center font-semibold text-rose-600">
                🔴 Red Chilli = Instant Game Over!
              </p>
            </div>

            <button
              type="button"
              onClick={startGame}
              className="mt-4 inline-flex h-11 shrink-0 items-center gap-2 rounded-xl bg-[#651F2B] px-7 text-sm font-bold text-white shadow-md transition hover:bg-[#7D2837]"
            >
              <Play className="h-4 w-4" />
              Start Playing
            </button>
          </div>
        )}

        {/* C. PAUSED SCREEN */}
        {gameState === 'paused' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#171717]/75 p-5 text-center text-white backdrop-blur-xs animate-fade-in">
            <h3 className="font-serif text-3xl font-bold">Game Paused</h3>
            <p className="mt-1 text-sm text-white/75">
              Current Score: <strong className="text-[#C49A52]">{score}</strong>
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setGameState('playing')}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#C49A52] px-6 text-sm font-bold text-[#171717] hover:bg-[#D4AD66]"
              >
                <Play className="h-4 w-4" />
                Resume
              </button>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white hover:bg-white/20"
              >
                <RotateCcw className="h-4 w-4" />
                Restart
              </button>
            </div>
          </div>
        )}

        {/* D. GAME OVER SCREEN */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto bg-[#171717]/88 p-5 text-center text-white backdrop-blur-xs animate-fade-in">
            {isNewRecord && score > 0 && (
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#C49A52] px-3.5 py-1 text-[11px] font-extrabold tracking-wider text-[#171717] uppercase shadow-md">
                <Sparkles className="h-3.5 w-3.5" />
                New High Score!
              </div>
            )}

            <h3 className="font-serif text-3xl font-bold text-rose-400 sm:text-4xl">
              GAME OVER!
            </h3>
            <p className="mt-1 text-xs text-white/75">
              You caught a fiery red chilli!
            </p>

            <div className="mt-4 grid w-full max-w-xs grid-cols-3 gap-2 rounded-2xl border border-white/15 bg-white/10 p-3">
              <div>
                <p className="text-[10px] text-white/65 uppercase">Final</p>
                <p className="text-base font-bold text-[#C49A52] sm:text-lg">
                  {score}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-white/65 uppercase">Best</p>
                <p className="text-base font-bold text-white sm:text-lg">
                  {highScore}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-white/65 uppercase">Caught</p>
                <p className="text-base font-bold text-emerald-400 sm:text-lg">
                  {itemsCollected}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={startGame}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#C49A52] px-6 text-sm font-bold text-[#171717] transition hover:bg-[#D4AD66]"
              >
                <RotateCcw className="h-4 w-4" />
                Play Again
              </button>
              <Link
                to={
                  orderId
                    ? `/track-order?orderId=${encodeURIComponent(orderId)}`
                    : '/menu'
                }
                className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" />
                {orderId ? 'Back to Order Tracking' : 'Back to Restaurant'}
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM CONTROLS BAR */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-100 bg-white px-3.5 py-2.5 text-xs text-[#6B6661] sm:px-5 sm:py-3">
        <span className="text-[11px] sm:text-xs">
          <strong className="text-[#171717]">Controls:</strong> Drag on mobile
          • ←/→ or A/D on desktop
        </span>

        <div className="flex items-center gap-2">
          {gameState === 'playing' && (
            <button
              type="button"
              onClick={() => setGameState('paused')}
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 font-semibold text-[#171717] hover:bg-[#FAF7F0]"
            >
              <Pause className="h-3.5 w-3.5" />
              Pause
            </button>
          )}
          {gameState === 'paused' && (
            <button
              type="button"
              onClick={() => setGameState('playing')}
              className="inline-flex items-center gap-1 rounded-lg bg-[#651F2B] px-2.5 py-1.5 font-semibold text-white"
            >
              <Play className="h-3.5 w-3.5" />
              Resume
            </button>
          )}
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2.5 py-1.5 font-semibold text-[#171717] hover:bg-[#FAF7F0]"
            aria-label={muted ? 'Unmute game sound' : 'Mute game sound'}
          >
            {muted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-500" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#651F2B]" />
            )}
            {muted ? 'Muted' : 'Sound'}
          </button>
        </div>
      </div>
    </div>
  );
};
