import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Shield,
  Calculator,
  FileText,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Copy,
  Download,
  Printer,
  CreditCard,
  X,
  Info,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  RotateCcw,
  Smartphone,
  Lock,
  ChevronDown,
  ExternalLink,
  Mail,
  ShieldCheck,
  Trash2,
  Bell,
  Play,
  Pause,
  Palette,
  Sun,
  Moon,
  Eye
} from 'lucide-react';

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  html {
    font-size: 15.5px;
    -webkit-text-size-adjust: 100%;
  }
  @media (min-width: 1024px) {
    html {
      font-size: 16.5px;
    }
  }
  @media (min-width: 1440px) {
    html {
      font-size: 17.5px;
    }
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  .pp-no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .pp-no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  /* Отклик кнопок */
  .pp-btn {
    position: relative;
    touch-action: manipulation;
    transition: transform 0.18s ease,
      box-shadow 0.2s ease,
      background-color 0.18s ease,
      border-color 0.18s ease,
      color 0.18s ease;
  }
  .pp-btn:hover {
    transform: translateY(-1px);
  }
  .pp-btn:active {
    transform: translateY(0px) scale(0.985);
    transition-duration: 0.08s;
  }

  .pp-tab-enter {
    animation: ppFadeUp 0.18s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .pp-fade-only {
    animation: ppFadeOnly 0.18s ease-out both;
  }
  @keyframes ppFadeOnly {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes ppFadeUp {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Анимации быстрого обзора */
  @keyframes ppPopIn {
    0% {
      opacity: 0;
      transform: translateY(6px) scale(0.97);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  .pp-pop-in {
    animation: ppPopIn 0.16s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes ppDashFlow {
    to {
      stroke-dashoffset: -28;
    }
  }
  .pp-dash-flow {
    animation: ppDashFlow 0.55s linear infinite;
  }
  @keyframes ppClickRipple {
    0% {
      transform: translate(-50%, -50%) scale(0.35);
      opacity: 0.7;
    }
    100% {
      transform: translate(-50%, -50%) scale(1.9);
      opacity: 0;
    }
  }
  .pp-click-ripple {
    animation: ppClickRipple 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  /* Логотип */
  .brand-logo-btn {
    transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  .brand-logo-btn:active {
    transform: scale(0.96);
  }
  .brand-shield-svg {
    transition: transform 0.42s cubic-bezier(0.3, 1.6, 0.5, 1), filter 0.3s ease;
    transform-origin: center;
  }
  .brand-logo-btn:hover .brand-shield-svg {
    transform: translateY(-2px) scale(1.09) rotate(-3deg);
    filter: drop-shadow(0 6px 12px rgba(0, 113, 227, 0.32));
  }
  .brand-check-path {
    stroke-dasharray: 28;
    stroke-dashoffset: 0;
  }
  .brand-logo-btn:hover .brand-check-path {
    animation: pp-check-draw 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes pp-check-draw {
    0% { stroke-dashoffset: 28; }
    100% { stroke-dashoffset: 0; }
  }

  /* Сцена раздела ловушек */
  .traps-stage {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #ffffff 0%, #f3f8ff 60%, #eaf3ff 100%);
  }
// ... existing code ...
  .traps-stage .btile.pulse {
    transform: scale(1.13);
  }

  /* Тёмная тема */
  .pp-app[data-theme="dark"] {
    background-color: #070B14;
    color: #F8FAFC;
    color-scheme: dark;
  }
// ... existing code ...
  .pp-app[data-theme="dark"] .traps-stage .btile {
    box-shadow: 0 0 0 5px rgba(15, 23, 42, 0.9), 0 14px 28px -10px rgba(0, 113, 227, 0.85);
  }

  /* Тема для дальтоников (палитра Okabe-Ito) */
  .pp-app[data-theme="colorblind"] [class*="text-[#0071E3]"] {
    color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] [class*="bg-[#0071E3]"] {
    background-color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] [class*="border-[#0071E3]"] {
    border-color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] [class*="text-[#1B873F]"] {
    color: #0072B2 !important;
  }
  .pp-app[data-theme="colorblind"] [class*="bg-[#F2FBF5]"] {
    background-color: #EFF8FF !important;
  }
  .pp-app[data-theme="colorblind"] [class*="border-[#34C759]"] {
    border-color: rgba(0, 114, 178, 0.35) !important;
  }
  .pp-app[data-theme="colorblind"] [class*="text-[#D70015]"],
  .pp-app[data-theme="colorblind"] [class*="text-[#FF3B30]"] {
    color: #D55E00 !important;
  }
  .pp-app[data-theme="colorblind"] [class*="bg-[#FFF5F5]"] {
    background-color: #FFF6EE !important;
  }
      const buildGradients = () => {
        if (width <= 0 || height <= 0) return;
        const bgGrad = ctx.createLinearGradient(0, 0, width * 0.5, height);
        if (isDark) {
          bgGrad.addColorStop(0, '#070B14');
          bgGrad.addColorStop(0.5, '#0A1324');
          bgGrad.addColorStop(1, '#070B14');
        } else if (isCB) {
          bgGrad.addColorStop(0, '#F5F7FA');
          bgGrad.addColorStop(0.5, '#EEF4FB');
          bgGrad.addColorStop(1, '#F5F7FA');
        } else {
          bgGrad.addColorStop(0, '#F5F5F7');
          bgGrad.addColorStop(0.5, '#F2F7FC');
          bgGrad.addColorStop(1, '#F5F5F7');
        }
        cachedBgGrad = bgGrad;

        const horizonY = height * 0.34;
        const radial = ctx.createRadialGradient(
          width * 0.5,
          horizonY,
          10,
          width * 0.5,
          horizonY,
          Math.max(width, height) * 0.72
        );
        if (isDark) {
          radial.addColorStop(0, `rgba(56, 189, 248, ${0.12 * gradientOpacity})`);
          radial.addColorStop(0.45, `rgba(0, 113, 227, ${0.07 * gradientOpacity})`);
          radial.addColorStop(1, 'rgba(7, 11, 20, 0)');
        } else if (isCB) {
          radial.addColorStop(0, `rgba(0, 114, 178, ${0.12 * gradientOpacity})`);
          radial.addColorStop(0.45, `rgba(0, 90, 181, ${0.06 * gradientOpacity})`);
          radial.addColorStop(1, 'rgba(245, 247, 250, 0)');
        } else {
          radial.addColorStop(0, `rgba(56, 189, 248, ${0.14 * gradientOpacity})`);
          radial.addColorStop(0.45, `rgba(0, 113, 227, ${0.07 * gradientOpacity})`);
          radial.addColorStop(1, 'rgba(245, 245, 247, 0)');
        }
        cachedRadialGrad = radial;
      };

      const fontPx = Math.max(10, Math.floor(effectiveCellSize * 0.7));
      ctx.font = `600 ${fontPx}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      buildGradients();

      cols = Math.ceil(width / effectiveCellSize) + 1;
      rows = Math.ceil(height / effectiveCellSize) + 1;
      cellRands = new Float32Array(cols * rows);
      colWaves = new Float32Array(cols);
      for (let r = 0; r < rows; r++) {
        const rowOffset = r * cols;
        for (let c = 0; c < cols; c++) {
          cellRands[rowOffset + c] = hash2D(c, r);
        }
      }
      if (prefersReducedMotion) render(performance.now());
    };

    const handleMouseMove = (e) => {
      if (!mouseInteraction) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleClick = (e) => {
      if (clickEffect !== 'wave') return;
      waves.push({ x: e.clientX, y: e.clientY, birth: performance.now() });
      if (waves.length > 4) waves.shift();
    };

    const handleVisibility = () => {
      isPageVisible = !document.hidden;
      if (isPageVisible && !animId && !prefersReducedMotion) {
        lastFrameTime = 0;
        animId = requestAnimationFrame(render);
      }
    };

    const render = (now) => {
      if (!isPageVisible) {
        animId = 0;
        return;
      }
      if (width <= 0 || height <= 0) {
        if (!prefersReducedMotion) animId = requestAnimationFrame(render);
        return;
      }

      const frameInterval = width < 640 ? 60 : 42;
      if (!prefersReducedMotion && lastFrameTime && now - lastFrameTime < frameInterval) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastFrameTime = now;

      const elapsed = ((now - startTime) / 1000) * speed;
      const introFactor = intro && !prefersReducedMotion ? Math.min(1, elapsed / 1.0) : 1;

      if (cachedBgGrad) {
        ctx.fillStyle = cachedBgGrad;
        ctx.fillRect(0, 0, width, height);
      }

      if (cachedRadialGrad) {
        if (introFactor < 1) {
          ctx.save();
          ctx.globalAlpha = introFactor;
          ctx.fillStyle = cachedRadialGrad;
          ctx.fillRect(0, 0, width, height);
          ctx.restore();
        } else {
          ctx.fillStyle = cachedRadialGrad;
          ctx.fillRect(0, 0, width, height);
        }
      }

      const maxDiag = Math.hypot(width, height);
      const scramblePx = maxDiag * scrambleRadius;
      const charCount = characters.length;
      const invSoftDenom = 1 / (0.28 + softness * 0.24);
      const elapsedFlow1 = elapsed * flow * 1.3;
      const elapsedFlow2 = elapsed * flow * 0.9;
      const elapsedFlicker = elapsed * 4.2;
      const grainStep = Math.floor(elapsed * 6);
      const mouseScrambleTick = Math.floor(now * 0.02);

      for (let w = waves.length - 1; w >= 0; w--) {
        if ((now - waves[w].birth) / 1000 > 2.2) waves.splice(w, 1);
      }

      for (let c = 0; c < cols; c++) {
        const nx = (c * effectiveCellSize + effectiveCellSize * 0.5) / width;
        colWaves[c] =
          0.33 +
          Math.sin(nx * 4.5 * scale + elapsedFlow1) * 0.08 +
          Math.cos(nx * 8.0 * scale - elapsedFlow2) * 0.04;
      }

      let lastFillStyle = '';

      for (let r = 0; r < rows; r++) {
        const py = r * effectiveCellSize + effectiveCellSize * 0.5;
        const ny = py / height;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const cellRand = cellRands[rowOffset + c];
          if (cellRand > density) continue;

          const px = c * effectiveCellSize + effectiveCellSize * 0.5;
          let fieldVal = 0;

          if (shape === 'horizon') {
            const distFromHorizon = (ny - colWaves[c]) * invSoftDenom;
            fieldVal = Math.exp(-(distFromHorizon * distFromHorizon));
          } else {
            const nx = px / width;
            fieldVal = 0.5 + 0.5 * Math.sin((nx + ny) * 6 * scale + elapsed * flow);
          }

          let waveBoost = 0;
          for (let w = 0; w < waves.length; w++) {
            const age = (now - waves[w].birth) / 1000;
            const radius = age * 460;
            const dClick = Math.hypot(px - waves[w].x, py - waves[w].y);
            const ringDiff = (dClick - radius) / 65;
            const ring = Math.exp(-(ringDiff * ringDiff)) * (1 - age / 2.2);
            if (ring > waveBoost) waveBoost = ring;
          }

          let mouseBoost = 0;
          if (mouse.active && mouseInteraction) {
            const dxm = px - mouse.x;
            const dym = py - mouse.y;
            if (Math.abs(dxm) < scramblePx && Math.abs(dym) < scramblePx) {
              const dm = Math.hypot(dxm, dym);
              if (dm < scramblePx) mouseBoost = 1 - dm / scramblePx;
            }
          }

          const flickerDelta =
            flicker > 0
              ? (Math.sin(elapsedFlicker + cellRand * 25) * 0.5 + 0.5) * flicker * 0.22
              : 0;
          const grainNoise = grain > 0 ? (hash2D(c + grainStep, r) - 0.5) * grain : 0;

          const rawIntensity =
            fieldVal + waveBoost * 0.7 + mouseBoost * 0.5 - flickerDelta + grainNoise;
          if (!Number.isFinite(rawIntensity)) continue;
          const intensity = rawIntensity < 0 ? 0 : rawIntensity > 1 ? 1 : rawIntensity;
          if (intensity < 0.07) continue;

          let charIdx = Math.floor(intensity * (charCount - 1));
          if (mouseBoost > 0.15 || waveBoost > 0.2) {
            charIdx = Math.max(1, Math.floor(hash2D(c + mouseScrambleTick, r) * (charCount - 1)));
          }

          const ch = characters[charIdx] || '+';
          if (ch === ' ') continue;

          const lutIdx = Math.min(LUT_SIZE, Math.floor(intensity * 1.1 * LUT_SIZE)) * 3;
          const alpha = Math.min(0.85, intensity * glyphOpacity * introFactor);
          const fillStyle = `rgba(${gradLut[lutIdx]},${gradLut[lutIdx + 1]},${gradLut[lutIdx + 2]},${alpha.toFixed(2)})`;
          if (fillStyle !== lastFillStyle) {
            ctx.fillStyle = fillStyle;
            lastFillStyle = fillStyle;
          }
          ctx.fillText(ch, px, py);
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    if (!prefersReducedMotion) {
      animId = requestAnimationFrame(render);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleClick);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [
    colorsKey,
    shape,
    characters,
    cellSize,
    density,
    glyphOpacity,
    flicker,
    softness,
    scale,
    flow,
    speed,
    gradientOpacity,
    grain,
    mouseInteraction,
    scrambleRadius,
    clickEffect,
    intro,
    isDark,
    isCB
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
      aria-hidden="true"
    />
  );
});

/* Интерактивный заголовок на canvas */
const TechText = React.memo(function TechText({
// ... existing code ...
      const springK = 140 * (1 - softness * 0.45);
      const damping = 11;
      const baseFontSize = letters.length > 0 ? letters[0].fontSize : fontSize;
      const mainFont = `${fontWeight} ${baseFontSize}px ${canvasFontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      letters.forEach((l, idx) => {
        if (l.ch === ' ') return;

        if (idx !== draggedIndex) {
          let targetX = l.homeX;
          let targetY = l.homeY;
          if (pointer.active) {
            const dx = l.homeX - pointer.x;
            const dy = l.homeY - l.height * 0.35 - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < reach && dist > 1) {
              const force = Math.pow(1 - dist / reach, 2) * 22;
              targetX += (dx / dist) * force;
              targetY += (dy / dist) * force;
            }
          }
          const isSettled =
            Math.abs(targetX - l.x) < 0.05 &&
            Math.abs(targetY - l.y) < 0.05 &&
            Math.abs(l.vx) < 0.05 &&
            Math.abs(l.vy) < 0.05 &&
            Math.abs(l.angle) < 0.001 &&
            Math.abs(l.vAngle) < 0.001;

          if (!isSettled) {
            const ax = (targetX - l.x) * springK - l.vx * damping;
            const ay = (targetY - l.y) * springK - l.vy * damping;
            l.vx += ax * dt;
            l.vy += ay * dt;
            l.x += l.vx * dt;
            l.y += l.vy * dt;

            const aAng = -l.angle * 120 - l.vAngle * 10;
            l.vAngle += aAng * dt;
            l.angle += l.vAngle * dt;
          }
        }

        const isHovered =
          pointer.active &&
          Math.abs(pointer.x - l.x) <= l.width * 0.56 &&
          Math.abs(pointer.y - (l.y - l.height * 0.4)) <= l.height * 0.62;

        ctx.save();
        ctx.translate(l.x, l.y);
        if (l.angle !== 0) ctx.rotate(l.angle);

        ctx.font = mainFont;

        const outerStrokeW = (isHovered ? strokeWidth + 0.7 : strokeWidth) * 1.9;
// ... existing code ...
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
});

/* Сцены для быстрого обзора сайта */
const TOUR_SCENARIOS = [
  {
    id: 'vacancy',
    tabLabel: 'Калькулятор',
    urlSlug: '#calculator',
    targetTab: 'calculator'
  },
  {
    id: 'documents',
    tabLabel: 'Документы',
    urlSlug: '#documents',
    targetTab: 'documents'
  },
  {
    id: 'money',
    tabLabel: 'Права 14–18',
    urlSlug: '#radar',
    targetTab: 'radar'
  },
  {
    id: 'traps',
    tabLabel: 'Ловушки',
    urlSlug: '#traps',
    targetTab: 'traps'
  }
];

const TOUR_CALC_VIOLATIONS = [
  {
    law: 'Ст. 94 ТК РФ',
    text: 'Смена 6 ч превышает допустимый максимум 4 ч в день в учебное время.'
  },
  {
    law: 'Ст. 92 ТК РФ',
    text: 'Недельная нагрузка 24 ч превышает норму 17,5 ч для 16–17 лет.'
  },
  {
    law: 'Ч. 4 ст. 70 ТК РФ',
    text: 'Испытательный срок для работников моложе 18 лет прямо запрещён.'
  }
];

const TOUR_RADAR_CARDS = [
  {
    yr: 14,
    badge: 'Ч. 3 ст. 63 ТК • Ст. 26 ГК РФ',
    title: '14 лет — Паспорт, лёгкий труд и своя карта',
    rights: [
      'Работа до 2,5 ч/день в учёбу и 4 ч в каникулы с согласия родителя',
      'Самостоятельное распоряжение зарплатой, вкладом и картой 14+'
    ]
  },
  {
    yr: 16,
    badge: 'Ч. 1 ст. 63 ТК • Ст. 27 ГК РФ',
    title: '16 лет — Самостоятельный трудовой договор',
    rights: [
      'Трудоустройство без согласия родителей до 4 ч/день (7 ч в каникулы)',
      'Право на эмансипацию — полную дееспособность до 18 лет'
    ]
  },
  {
    yr: 18,
    badge: 'Ст. 21 ГК • Ст. 91 ТК РФ',
    title: '18 лет — Полная дееспособность',
    rights: [
      'Совершение любых гражданско-правовых сделок без ограничений',
      'Стандартная 40-часовая рабочая неделя без возрастных лимитов'
    ]
  }
];

const TOUR_DOC_SAMPLE = {
  org: 'ИП Спуркисян А.А.',
  child: 'Клапонисян Максим, 15 лет',
  role: 'бариста (выходные и после уроков)'
};

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

const SiteVideoTour = React.memo(function SiteVideoTour({ onNavigate, theme }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [progress, setProgress] = useState(0);
  const [targetPoints, setTargetPoints] = useState({});

  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const targetRefs = useRef({});
  const rafRef = useRef(0);
  const startedAtRef = useRef(0);
  const pausedProgressRef = useRef(0);
  const lastEmitRef = useRef(0);

  // Длительность одной сцены (мс)
  const SCENE_DURATION = 2800;
  const TOTAL_SCENES = TOUR_SCENARIOS.length;
// ... existing code ...
  // Сцена 1: калькулятор подработки
  const calcAgePicked = progress >= 0.1;
  const calcRatio = easeOutCubic((progress - 0.1) / 0.26);
  const calcShift = Math.round((2 + calcRatio * 4) * 2) / 2;
  const calcWeek = Math.round(10 + calcRatio * 14);
  const calcProbation = progress >= 0.38;
  const calcVerdictReady = progress >= 0.46;

  // Сцена 2: конструктор документов
  const docOrgTyped = TOUR_DOC_SAMPLE.org.slice(
    0,
    Math.round(clamp01((progress - 0.04) / 0.16) * TOUR_DOC_SAMPLE.org.length)
  );
  const docChildTyped = TOUR_DOC_SAMPLE.child.slice(
    0,
    Math.round(clamp01((progress - 0.22) / 0.16) * TOUR_DOC_SAMPLE.child.length)
  );
  const docRoleTyped = TOUR_DOC_SAMPLE.role.slice(
    0,
    Math.round(clamp01((progress - 0.4) / 0.16) * TOUR_DOC_SAMPLE.role.length)
  );
  const docSignProgress = easeOutCubic((progress - 0.56) / 0.16);
  const docDownloaded = progress >= 0.74;

  // Сцена 3: шкала прав 14 / 16 / 18 и финансы
  const radarStep = progress < 0.28 ? 0 : progress < 0.58 ? 1 : 2;
  const financeDropper = progress >= 0.58;

  // Сцена 4: ловушки работодателей
  const trapIntercepted = progress >= 0.36;
  const trapCopied = progress >= 0.68;

  // Обновляем координаты кнопок при смене сцены
  useEffect(() => {
    const rafId = requestAnimationFrame(measureTargets);
    const timer = setTimeout(measureTargets, 140);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
    };
  }, [sceneIndex, calcVerdictReady, trapIntercepted, docDownloaded, measureTargets]);

  // Координаты анимированного указателя по элементам текущей сцены
  const cursorState = useMemo(() => {
// ... existing code ...
      className={`relative overflow-hidden rounded-2xl border transition-colors ${
        isDark
          ? 'bg-[#0B1222]/95 border-white/12 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.6)]'
          : 'bg-white/95 border-black/[0.09] shadow-[0_12px_32px_-16px_rgba(15,23,42,0.12)]'
      }`}
    >
      {/* Панель переключения сцен */}
      <div
        className={`relative px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-[#070B14]/95 border-white/10' : 'bg-[#F8F9FA] border-black/[0.07]'
        }`}
      >
// ... existing code ...
        {/* Полоса прогресса сцены */}
        <div className="absolute left-0 right-0 bottom-0 h-[2px] bg-transparent overflow-hidden">
          <div
            className="h-full"
            style={{
              width: `${Math.round(progress * 100)}%`,
              backgroundColor: primaryAccent
            }}
          />
        </div>
      </div>

      {/* Область текущей сцены */}
      <div
        ref={stageRef}
        className={`relative p-5 sm:p-8 lg:p-9 min-h-[340px] sm:min-h-[370px] flex flex-col justify-center overflow-hidden ${
          isDark ? 'bg-[#0C1424]' : 'bg-[#F5F6F8]'
        }`}
      >
        {/* Сцена 1: калькулятор */}
        {sceneIndex === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch w-full pp-fade-only">
            <div
              className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-4 ${
                isDark ? 'bg-[#0F172A] border-white/10' : 'bg-white border-black/[0.07]'
              }`}
            >
// ... existing code ...
                  <div className="space-y-2.5">
                    {TOUR_CALC_VIOLATIONS.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className={`rounded-xl px-3.5 py-2.5 border flex items-start gap-2.5 text-xs sm:text-sm ${
                          isDark
                            ? 'bg-[#0F172A]/80 border-white/10'
                            : 'bg-white/95 border-black/[0.06]'
                        }`}
                      >
// ... existing code ...
        {/* Сцена 2: конструктор документов */}
        {sceneIndex === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch w-full pp-fade-only">
// ... existing code ...
              {/* Бланк документа */}
            <div
              className={`lg:col-span-7 rounded-2xl p-6 sm:p-7 border shadow-md flex flex-col justify-between ${
// ... existing code ...
        {/* Сцена 3: шкала прав и финансы */}
        {sceneIndex === 2 && (
          <div className="w-full space-y-5 pp-fade-only">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 sm:gap-3">
                {TOUR_RADAR_CARDS.map((item, idx) => {
                  const active = idx === radarStep;
                  const passed = idx <= radarStep;
                  const pressed = cursorState.clickId === `s2-${item.yr}`;
                  return (
                    <React.Fragment key={item.yr}>
                      <div
                        ref={(el) => {
                          if (el) targetRefs.current[`radar-yr-${idx}`] = el;
                        }}
                        style={
                          active
                            ? { backgroundColor: primaryAccent }
                            : passed
                            ? {
                                borderColor: primaryAccent,
                                color: accentText
                              }
                            : undefined
                        }
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-150 ${
                          pressed ? 'scale-95' : active ? 'scale-105' : ''
                        } ${
                          active
                            ? 'text-white border-transparent shadow-sm'
                            : isDark
                            ? 'bg-white/[0.05] border-white/12 text-slate-300'
                            : 'bg-white border-black/[0.08] text-[#6E6E73]'
                        }`}
                      >
                        {item.yr} лет
                      </div>
                      {idx < 2 && (
                        <div
                          className={`w-8 sm:w-14 h-1 rounded-full transition-colors duration-200 ${
                            idx < radarStep
                              ? ''
                              : isDark
                              ? 'bg-white/10'
                              : 'bg-black/[0.08]'
                          }`}
                          style={idx < radarStep ? { backgroundColor: primaryAccent } : undefined}
                        />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <span className="text-xs font-semibold" style={{ color: accentText }}>
                {TOUR_RADAR_CARDS[radarStep].badge}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
              <div
                key={radarStep}
                className={`lg:col-span-7 rounded-2xl p-6 border shadow-sm flex flex-col justify-between pp-fade-only ${
                  isDark ? 'bg-[#0F172A] border-white/10' : 'bg-white border-black/[0.07]'
                }`}
              >
                <div className="space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight">
                    {TOUR_RADAR_CARDS[radarStep].title}
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {TOUR_RADAR_CARDS[radarStep].rights.map((line, lIdx) => (
                      <li key={lIdx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: okColor }}
                        />
                        <span className="leading-relaxed opacity-90">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 rounded-xl p-3.5 border flex items-start gap-2.5 transition-colors duration-200 ${
// ... existing code ...
              {/* Молодёжная карта 14+ */}
              <div className="lg:col-span-5 flex items-center">
                <div
                  style={{
                    background: financeDropper
                      ? isCB
                        ? '#9A3412'
                        : '#991B1B'
                      : isCB
                      ? '#004A99'
                      : '#14233C'
                  }}
                  className="relative w-full aspect-[1.65/1] rounded-2xl p-5 sm:p-6 text-white border border-white/10 shadow-md overflow-hidden flex flex-col justify-between transition-colors duration-300"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-white/90" />
                      <span className="text-xs font-bold tracking-wider uppercase text-white/90">
                        МОЛОДЁЖНАЯ КАРТА 14+
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold bg-white/15 px-2.5 py-0.5 rounded-md">
                      {financeDropper ? 'РИСК БЛОКИРОВКИ' : 'СТ. 26 ГК РФ'}
                    </span>
                  </div>

                  {/* Чип карты */}
                  <div className="relative z-10 flex items-center justify-between my-2">
// ... existing code ...
        {/* Сцена 4: ловушки работодателей */}
        {sceneIndex === 3 && (
          <div className="w-full space-y-5 pp-fade-only">
// ... existing code ...
              {/* Щит и ссылка на статью */}
              <div className="lg:col-span-2 flex lg:flex-col items-center justify-center gap-2 py-1">
// ... existing code ...
        {/* Указатель для демонстрации переходов */}
        {cursorState.pt && (
          <div
            className="hidden sm:block pointer-events-none absolute left-0 top-0 z-30 will-change-transform"
// ... existing code ...
  );
});

/* Карусель разделов */
const FlexCarousel = React.memo(function FlexCarousel({
// ... existing code ...
  );
});

/* Сцена радара ловушек работодателей */
const PEEP_BASE =
  'https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/';
// ... existing code ...
    const ctx = fx.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = root.clientWidth || 960;
// ... existing code ...
      if (a >= 2.55 && a < 3.4) {
        const u = ease((a - 2.55) / 0.85);
        ctx.save();
        if (W >= 640) {
          ctx.shadowColor = al(0.75);
          ctx.shadowBlur = 10;
        }
        for (let i = 0; i < 10; i++) {
// ... existing code ...
      {/* Щит и подсказка статьи */}
      <div className="relative z-10 flex flex-col items-center mt-7 mb-2">
        <div
// ... existing code ...
const CHECKLIST_STORAGE_KEY = 'pravopodrostka_checklist_v1';
const THEME_STORAGE_KEY = 'pravopodrostka_theme_v1';
const PRIVACY_ACCEPTED_STORAGE_KEY = 'pravopodrostka_privacy_accepted_v1';
const SUPPORT_EMAILS = ['spartaksarkisyan22@gmail.com', 'a75379995@gmail.com'];
const SUPPORT_MAIL_SUBJECT = encodeURIComponent('Обращение с сайта «ПравоПодростка 14–17»');
const getSupportMailto = (email) => `mailto:${email}?subject=${SUPPORT_MAIL_SUBJECT}`;
const SUPPORT_ALL_MAILTO = `mailto:${SUPPORT_EMAILS.join(',')}?subject=${SUPPORT_MAIL_SUBJECT}`;

const SEO_METADATA = {
// ... existing code ...
const USEFUL_RESOURCES = [
  {
    category: 'Высшая государственная власть',
    title: 'Официальный сайт Президента РФ',
    desc: 'Федеральные законы, указы, инициативы по поддержке молодёжи и официальная интернет-приёмная.',
    domain: 'kremlin.ru',
    url: 'http://kremlin.ru/'
  },
  {
    category: 'Защита трудовых прав',
    title: 'Онлайнинспекция.рф (Роструд)',
    desc: 'Официальный сервис Федеральной службы по труду и занятости: подача жалобы на работодателя и бесплатные консультации.',
    domain: 'онлайнинспекция.рф',
    url: 'https://xn--80akibcicpdbetz7e2g.xn--p1ai/'
  },
  {
    category: 'Права несовершеннолетних',
    title: 'Уполномоченный при Президенте РФ по правам ребёнка',
    desc: 'Правовая помощь подросткам и родителям, защита прав в школе, семье и при трудоустройстве.',
    domain: 'deti.gov.ru',
    url: 'http://deti.gov.ru/'
  },
  {
    category: 'Государственные сервисы',
    title: 'Портал Госуслуг РФ',
    desc: 'Оформление паспорта с 14 лет, СНИЛС, ИНН, справки для трудоустройства и цифровые сервисы для школьников.',
    domain: 'gosuslugi.ru',
    url: 'https://www.gosuslugi.ru/'
  },
  {
    category: 'Финансовая безопасность',
    title: 'Финансовая культура (Банк России)',
    desc: 'Официальный просветительский портал ЦБ РФ: правила безопасности с банковской картой и защита от мошенников.',
    domain: 'fincult.info',
    url: 'https://fincult.info/'
  },
  {
    category: 'Официальные тексты законов',
    title: 'Официальный интернет-портал правовой информации',
    desc: 'Государственная эталонная база актуальных редакций Трудового и Гражданского кодексов РФ.',
    domain: 'pravo.gov.ru',
    url: 'http://pravo.gov.ru/'
  }
];

const SECRET_SCENARIOS = [
  [
    { id: 1, title: 'Обращение сформировано', desc: 'Проверка норм гл. 42 ТК РФ завершена' },
    { id: 2, title: 'Требуется подпись', desc: 'Согласование законного представителя' },
    { id: 3, title: 'Пакет документов готов', desc: 'Правовая защита активирована' }
  ],
  [
    { id: 1, title: 'Проверка договора', desc: 'Пункт об испытательном сроке отклонён (ст. 70 ТК)' },
    { id: 2, title: 'Расчёт смены выполнен', desc: 'График приведён к норме ст. 94 ТК РФ' },
    { id: 3, title: 'Гарантии подтверждены', desc: 'Условия соответствуют трудовому кодексу' }
  ],
  [
    { id: 1, title: 'Запрос на оплату смен', desc: 'Фиксация фактического допуска по ст. 67 ТК РФ' },
    { id: 2, title: 'Запрет удержаний', desc: 'Штрафы аннулированы на основании ст. 192 ТК РФ' },
    { id: 3, title: 'Претензия готова', desc: 'Документ сформирован для вручения' }
  ],
  [
    { id: 1, title: 'Финансовый контроль 14+', desc: 'Право распоряжения доходом по п. 2 ст. 26 ГК РФ' },
    { id: 2, title: 'Проверка безопасности', desc: 'Ограничения сделок и вкладов учтены' },
    { id: 3, title: 'Статус: защищено', desc: 'Юридическая памятка активна' }
  ]
];

const navItems = [
  { id: 'overview', label: 'Обзор', icon: Shield },
  { id: 'calculator', label: 'Калькулятор подработки', icon: Calculator },
  { id: 'documents', label: 'Конструктор документов', icon: FileText },
  { id: 'radar', label: 'Шкала прав и финансы', icon: Scale },
  { id: 'traps', label: 'Ловушки работодателей', icon: AlertTriangle },
  { id: 'resources', label: 'Источники', icon: ExternalLink }
];

const carouselModules = [
  {
    id: 'mod-calc',
    targetTab: 'calculator',
    icon: Calculator,
    badge: 'Инструмент 01',
    title: 'Калькулятор подработки',
    description:
      'Мгновенная проверка графика смен, испытательного срока и условий вакансии по нормам Трудового кодекса РФ.',
    highlights: ['Лимит часов для 14, 15, 16 и 17 лет', 'Проверка учебы и каникул отдельно'],
    lawRef: 'Ст. 70, 92, 94 ТК РФ'
  },
  {
    id: 'mod-docs',
    targetTab: 'documents',
    icon: FileText,
    badge: 'Инструмент 02',
    title: 'Конструктор документов',
    description:
      'Автоматическая генерация заявлений и согласий с возможностью копирования, выгрузки в .txt и печати.',
    highlights: [
      'Согласие родителей на работу в 14 лет',
      'Требование оплаты стажировки и отпуска'
    ],
    lawRef: 'Ст. 63, 67, 267 ТК РФ'
  },
  {
    id: 'mod-radar',
    targetTab: 'radar',
    icon: Scale,
    badge: 'Инструмент 03',
    title: 'Шкала прав 14 / 16 / 18',
    description:
      'Наглядное сравнение расширения дееспособности и наступления юридической ответственности по возрастам.',
    highlights: ['Самостоятельный договор с 16 лет', 'Условия эмансипации несовершеннолетних'],
    lawRef: 'Ст. 21, 26, 27 ГК РФ'
  },
  {
    id: 'mod-finance',
    targetTab: 'radar',
    scrollToFinance: true,
    icon: CreditCard,
    badge: 'Инструмент 04',
    title: 'Карты и финансы с 14 лет',
    description:
      'Симулятор банковских сделок: покупка техники на свой заработок, вклады, возврат товара и защита от дропперства.',
    highlights: ['Право распоряжаться зарплатой и вкладом', 'Защита от мошеннических переводов'],
    lawRef: 'П. 2 ст. 26 ГК РФ'
  },
  {
    id: 'mod-traps',
    targetTab: 'traps',
    icon: AlertTriangle,
    badge: 'Инструмент 05',
    title: 'Ловушки работодателей',
    description:
      'Разбор 5 незаконных уловок при приеме на работу и готовые вежливые формулировки ответа со ссылкой на закон.',
    highlights: ['Запрет штрафов за опоздание и бой посуды', 'Оплата каждого часа «пробной смены»'],
    lawRef: 'Ст. 16, 192, 244 ТК РФ'
  },
  {
    id: 'mod-resources',
    targetTab: 'resources',
    icon: ExternalLink,
    badge: 'Инструмент 06',
    title: 'Официальные источники РФ',
    description:
      'Прямые ссылки на сайт Президента РФ, Онлайнинспекцию.рф, Госуслуги, портал Банка России и эталонную базу законов.',
    highlights: ['kremlin.ru и pravo.gov.ru', 'Подача жалобы через Онлайнинспекцию.рф'],
    lawRef: 'Госпорталы РФ'
  }
];

const checklistItems = [
  {
    title: '1. Письменный трудовой договор (ст. 67 ТК РФ)',
    desc: 'Работодатель готов подписать договор в двух экземплярах не позднее 3 дней с начала работы.'
  },
  {
    title: '2. Отсутствие испытательного срока (ст. 70 ТК РФ)',
    desc: 'В договоре нет условий о «бесплатной стажировке» или испытательном сроке.'
  },
  {
    title: '3. Соблюдение нормы часов (ст. 92, 94 ТК РФ)',
    desc: 'Длительность смены и недели не превышает федеральный лимит для вашего возраста.'
  },
  {
    title: '4. Медосмотр за счет компании (ст. 266 ТК РФ)',
    desc: 'Работодатель выдал направление и сам оплачивает обязательный медосмотр.'
  },
  {
    title: '5. Отсутствие денежных штрафов (ст. 192 ТК РФ)',
    desc: 'В правилах нет незаконных удержаний из зарплаты за опоздания или бой посуды.'
  }
];

const radarData = {
  14: {
    title: '14 лет — частичная дееспособность (ст. 26 ГК РФ)',
    rights: [
      'Получение паспорта гражданина РФ и право самостоятельно обращаться в суд за защитой своих прав по семейным спорам.',
      'Трудоустройство на легкий труд в свободное от учебы время с письменного согласия одного из родителей и органа опеки (ч. 3 ст. 63 ТК РФ).',
      'Самостоятельное распоряжение своим заработком, стипендией и иными доходами без согласия родителей (п. 2 ст. 26 ГК РФ).',
      'Открытие банковских счетов и вкладов на свое имя и распоряжение ими, осуществление прав автора.'
    ],
    liability: [
      'Самостоятельная имущественная ответственность по сделкам, совершенным самостоятельно (п. 3 ст. 26 ГК РФ).',
      'Уголовная ответственность по перечню тяжких и особо тяжких преступлений (ч. 2 ст. 20 УК РФ).',
      'Соблюдение трудовой дисциплины при работе по трудовому договору.'
    ]
  },
  16: {
    title: '16 лет — самостоятельный трудовой договор и право на эмансипацию',
    rights: [
      'Самостоятельное заключение трудового договора без согласия родителей (ч. 1 ст. 63 ТК РФ).',
      'Право на эмансипацию — объявление полностью дееспособным при работе по трудовому договору или ведении предпринимательства (ст. 27 ГК РФ).',
      'Право вступать в кооперативы и регистрироваться в качестве самозанятого / ИП с согласия родителей.'
    ],
    liability: [
      'Наступление административной ответственности по КоАП РФ в полном объеме (ст. 2.3 КоАП РФ).',
      'Наступление уголовной ответственности за все преступления, предусмотренные УК РФ (ч. 1 ст. 20 УК РФ).',
      'Полная ответственность за сохранность вверенных банковских карт и электронных средств платежа.'
    ]
  },
  18: {
    title: '18 лет — совершеннолетие и полная дееспособность (ст. 21 ГК РФ)',
    rights: [
      'Приобретение гражданской дееспособности в полном объеме — совершение любых сделок без ограничений.',
      'Снятие возрастных лимитов рабочего времени (стандартная 40-часовая рабочая неделя по ст. 91 ТК РФ).',
      'Активное избирательное право (участие в выборах и референдумах).'
    ],
    liability: [
      'Полная самостоятельная имущественная, административная и уголовная ответственность.',
      'Исполнение воинской обязанности (для граждан мужского пола).'
    ]
  }
};

const financeScenarios = {
  card14: {
    ok: true,
    title: 'Разрешено законом (подп. 3 п. 2 ст. 26 ГК РФ)',
    desc: 'С 14 лет (после получения паспорта) несовершеннолетний вправе самостоятельно, без согласия родителей, вносить вклады в кредитные организации и распоряжаться ими, а также оформить молодежную дебетовую карту.'
  },
  own_money: {
    ok: true,
    title: 'Сделка полностью законна (подп. 1 п. 2 ст. 26 ГК РФ)',
    desc: 'Законом установлено, что подросток от 14 до 18 лет распоряжается своим заработком, стипендией и иными собственными доходами абсолютно самостоятельно. Родители не могут отменить покупку, совершенную на лично заработанные деньги.'
  },
  parent_money: {
    ok: false,
    title: 'Требуется письменное согласие родителей (п. 1 ст. 26 ГК РФ)',
    desc: 'Если покупка совершается не на собственный заработок/стипендию, а на крупную сумму, подаренную или выданную родителями (и сделка выходит за рамки мелкой бытовой), требуется письменное согласие законных представителей.'
  },
  return_item: {
    ok: true,
    title: 'Подросток вправе сам вернуть некачественный товар (Закон о защите прав потребителей)',
    desc: 'Если подросток с 14 лет самостоятельно совершил покупку, он сам является стороной договора розничной купли-продажи и вправе предъявить продавцу претензию о возврате денег или обмене бракованного товара.'
  },
  dropper: {
    ok: false,
    title:
      'Опасно! Уголовная и имущественная ответственность (ст. 159, 187 УК РФ и ст. 1102 ГК РФ)',
    desc: 'Передача своей банковской карты, логина от онлайн-банка или пересылка чужих денег за вознаграждение — участие в мошеннических схемах (дропперство). С 16 лет за это наступает уголовная ответственность, а пострадавшие вправе через суд взыскать всю сумму перевода.'
  },
  emancipation: {
    ok: true,
    title: 'Возможна эмансипация (ст. 27 ГК РФ)',
    desc: 'Несовершеннолетний, достигший 16 лет, может быть объявлен полностью дееспособным, если он работает по трудовому договору или с согласия родителей занимается предпринимательством.'
  }
};

const employerTraps = [
  {
    title: '«Первые 1–2 недели — неоплачиваемая стажировка»',
    law: 'Ст. 15, 16, 67 и 132 ТК РФ',
    explain:
      'В Трудовом кодексе РФ нет понятия «бесплатной стажировки». Если вы вышли на рабочее место и выполняете поручения менеджера, трудовой договор считается заключенным с первой минуты работы, и каждый час обязан быть оплачен.',
    reply:
      '«Согласно ст. 16 и ч. 2 ст. 67 ТК РФ фактический допуск к работе означает заключение трудового договора. Прошу оформить договор с первого дня и оплатить все отработанные часы».'
  },
  {
    title: '«Для несовершеннолетних устанавливаем испытательный срок 2 недели»',
    law: 'Абз. 4 ч. 4 ст. 70 ТК РФ',
    explain:
      'Закон прямо запрещает устанавливать испытательный срок при приеме на работу для лиц моложе 18 лет. Даже если такой пункт включить в договор, он не имеет юридической силы.',
    reply:
      '«В соответствии с частью 4 статьи 70 Трудового кодекса РФ испытательный срок для несовершеннолетних запрещен. Пожалуйста, исключите это условие из договора».'
  },
  {
    title: '«Опоздал на 5 минут или разбил кружку — штраф 1000 ₽ из зарплаты»',
    law: 'Ст. 192 и ст. 244 ТК РФ',
    explain:
      'Работодатель вправе применить только три вида дисциплинарного взыскания: замечание, выговор или увольнение. Денежные штрафы незаконны. Кроме того, с работниками до 18 лет запрещено заключать договоры о полной материальной ответственности (ст. 244 ТК РФ).',
    reply:
      '«Статья 192 ТК РФ не предусматривает денежных штрафов, а по ст. 244 ТК РФ договоры о полной материальной ответственности с несовершеннолетними не заключаются».'
  },
  {
    title: '«Работаем без оформления, зарплату отдадим наличными в конце месяца»',
    law: 'Ст. 67 ТК РФ и ст. 5.27 КоАП РФ',
    explain:
      'Неофициальная работа лишает подростка гарантии выплаты заработной платы и защиты при травме. За уклонение от оформления трудового договора работодателю грозит крупный штраф по ст. 5.27 КоАП РФ.',
    reply:
      '«По статье 67 ТК РФ трудовой договор должен быть оформлен в письменной форме в двух экземплярах не позднее трех рабочих дней со дня начала работы».'
  },
  {
    title: '«Ты нам больше не подходишь, завтра не выходи (увольнение одним днем)»',
    law: 'Ст. 269 ТК РФ',
    explain:
      'Расторжение трудового договора с работником в возрасте до 18 лет по инициативе работодателя (за исключением ликвидации организации) допускается только с согласия Государственной инспекции труда и комиссии по делам несовершеннолетних.',
    reply:
      '«Согласно статье 269 ТК РФ увольнение работника до 18 лет по инициативе работодателя возможно только при наличии согласия Государственной инспекции труда и комиссии по делам несовершеннолетних».'
  }
];

const privacySections = [
  {
    num: '1',
    title: 'Общие положения',
    paragraphs: [
      'Настоящая Политика конфиденциальности определяет порядок обработки и защиты информации пользователей сайта «ПравоПодростка 14–17» (далее — Сайт).',
      'Сайт предназначен для предоставления несовершеннолетним информационных материалов об их трудовых и гражданских правах, а также для использования справочных инструментов и калькуляторов.',
      'Главный принцип работы Сайта — минимизация сбора персональных данных. Для использования основных возможностей Сайта регистрация и создание личного кабинета не требуются.'
    ]
  },
  {
    num: '2',
    title: 'Какие данные собираются',
    paragraphs: [
      'Сайт не предусматривает обязательного предоставления пользователями фамилии, имени, отчества, номера телефона, адреса проживания, паспортных данных и иных сведений, позволяющих установить личность пользователя.',
      'При использовании Сайта:'
    ],
    bullets: [
      'не требуется регистрация или создание учётной записи;',
      'не предусмотрена обязательная передача контактных данных;',
      'не осуществляется отправка введённых в конструктор документов сведений на сервер Сайта;',
      'не требуется указывать реальные персональные данные для использования калькуляторов и справочных материалов.'
    ],
    afterParagraphs: [
      'Пользователь самостоятельно решает, какие сведения вводить в поля конструктора документов. Рекомендуется использовать условные данные или образцы, не содержащие реальной персональной информации.'
    ]
  },
  {
    num: '3',
    title: 'Использование локального хранилища',
    paragraphs: [
      'Для сохранения отметок в интерактивном чек-листе, выбранной темы и факта ознакомления с настоящей Политикой Сайт использует локальное хранилище браузера (localStorage).',
      'Эти сведения хранятся исключительно на вашем устройстве и никуда не передаются.',
      'Пользователь может удалить сохранённые данные, очистив данные сайта в настройках своего браузера или нажав кнопку ниже.'
    ],
    hasClearStorageAction: true
  },
  {
    num: '4',
    title: 'Работа конструктора документов и калькулятора',
    paragraphs: [
      'Встроенные калькуляторы выполняют расчёты непосредственно в браузере пользователя.',
      'Конструктор документов позволяет сформировать текст типовых заявлений и согласий. Введённая информация обрабатывается на стороне устройства пользователя, а готовый документ скачивается в виде файла.',
      'Сайт не предусматривает передачу введённых в конструктор сведений третьим лицам.'
    ]
  },
  {
    num: '5',
    title: 'Защита информации несовершеннолетних',
    paragraphs: [
      'Поскольку Сайт ориентирован на несовершеннолетних пользователей, особое внимание уделяется защите их частной жизни.',
      'Администрация Сайта рекомендует:'
    ],
    bullets: [
      'не размещать в открытом доступе личные данные;',
      'не вводить сведения о документах, удостоверяющих личность;',
      'не сообщать посторонним номера телефонов, домашние адреса и пароли;',
      'использовать условные данные при заполнении образцов документов.'
    ]
  },
  {
    num: '6',
    title: 'Передача информации третьим лицам',
    paragraphs: [
      'Сайт не предусматривает самостоятельную передачу введённых пользователями сведений третьим лицам в рекламных или коммерческих целях.',
      'При этом техническая инфраструктура, на которой размещён Сайт, может обрабатывать техническую информацию, необходимую для его работы и обеспечения безопасности.'
    ]
  },
  {
    num: '7',
    title: 'Файлы cookie и техническая информация',
    paragraphs: [
      'Для работы отдельных функций Сайт может использовать возможности браузера, включая локальное хранилище.',
      'Сайт не заявляет об использовании рекламных cookie и систем аналитики для отслеживания поведения пользователей.'
    ]
  },
  {
    num: '8',
    title: 'Права пользователей',
    paragraphs: [
      'Пользователь вправе самостоятельно прекратить использование Сайта, удалить сохранённые в браузере данные и не вводить в поля Сайта сведения, позволяющие установить его личность.'
    ]
  },
  {
    num: '9',
    title: 'Изменение Политики конфиденциальности',
    paragraphs: [
      'Администрация Сайта вправе вносить изменения в настоящую Политику при изменении функциональности Сайта или требований законодательства.'
    ]
  },
  {
    num: '10',
    title: 'Контактная информация',
    paragraphs: [
      'По вопросам работы Сайта и конфиденциальности можно обратиться по адресам электронной почты:'
    ],
    hasContactEmail: true
  }
];

const faqItems = [
  {
    q: 'Нужно ли согласие родителей, если мне уже исполнилось 16 лет?',
    a: 'Нет. Согласно части 1 статьи 63 ТК РФ, заключать трудовой договор самостоятельно гражданин вправе с 16 лет. Согласие одного из родителей требуется только в 14 и 15 лет.'
  },
  {
    q: 'Как должна оплачиваться работа несовершеннолетнего при сокращенной смене?',
    a: 'По ст. 271 ТК РФ при повременной оплате зарплата выплачивается пропорционально отработанному времени, при этом работодатель вправе доплачивать до уровня полной ставки.'
  },
  {
    q: 'Имеет ли право работодатель отправить меня на «пробную смену» бесплатно?',
    a: 'Нет. По ст. 16 и ч. 2 ст. 67 ТК РФ, как только вы приступили к работе с ведома работодателя, трудовой договор считается заключенным, а каждый отработанный час подлежит оплате.'
  },
  {
    q: 'Кто обязан оплачивать медицинский осмотр при устройстве на работу до 18 лет?',
    a: 'Согласно ст. 266 ТК РФ обязательный предварительный медосмотр для лиц моложе 18 лет оплачивается исключительно за счет средств работодателя.'
  },
  {
    q: 'Могут ли родители забрать деньги, которые подросток заработал сам?',
    a: 'Нет. Подп. 1 п. 2 ст. 26 ГК РФ закрепляет за подростками 14–18 лет право самостоятельно распоряжаться своим заработком, стипендией и вкладами.'
  }
];

export default function App() {
// ... existing code ...
  // Если пользователь открыл защищённый раздел напрямую по хэшу, сначала показываем Политику
  useEffect(() => {
    if (PROTECTED_TABS.has(activeTab) && !privacyAccepted) {
      setPendingConsentAction({ type: 'tab', tabId: activeTab, options: {} });
      performNavigation('overview');
    }
  }, [activeTab, privacyAccepted, performNavigation]);

  const triggerSecretLogoSequence = useCallback(() => {
    secretTimersRef.current.forEach((id) => clearTimeout(id));
    secretTimersRef.current = [];
    setSecretLogs([]);

    const steps = SECRET_SCENARIOS[secretScenarioIdxRef.current % SECRET_SCENARIOS.length];
    secretScenarioIdxRef.current += 1;

    steps.forEach((step, idx) => {
      const tId = setTimeout(() => {
        setSecretLogs((prev) => [...prev, step]);
      }, idx * 750);
      secretTimersRef.current.push(tId);
    });

    const clearId = setTimeout(() => {
      setSecretLogs([]);
    }, 5400);
    secretTimersRef.current.push(clearId);
  }, []);

  const handleLogoClick = useCallback(() => {
// ... existing code ...
      document.body.removeChild(ta);
      showToast(message);
    },
    [showToast]
  );

  const handleOpenCarouselModule = useCallback(
    (item) => navigateTo(item.targetTab, { scrollToFinance: Boolean(item.scrollToFinance) }),
    [navigateTo]
  );

  // Чек-лист перед первой сменой
  const [checklist, setChecklist] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 5) return parsed;
      }
    } catch (_e) {
      // локальное хранилище может быть недоступно
    }
    return [false, false, false, false, false];
  });
// ... existing code ...
  // Конструктор документов
  const [docType, setDocType] = useState('consent');
  const [docEmployer, setDocEmployer] = useState('');
  const [docPerson1, setDocPerson1] = useState('');
  const [docPerson2, setDocPerson2] = useState('');
  const [docExtra1, setDocExtra1] = useState('');
  const [docDate, setDocDate] = useState(() => new Date().toISOString().split('T')[0]);

  const documentText = useMemo(() => {
    const employer = docEmployer.trim() || '[Наименование организации / ИП]';
    const p1 = docPerson1.trim() || '[ФИО заявителя]';
    const p2 = docPerson2.trim() || '[Данные несовершеннолетнего / параметры]';
    const e1 = docExtra1.trim() || '[Должность]';
    const dateFormatted = docDate ? new Date(docDate).toLocaleDateString('ru-RU') : '[Дата]';

    if (docType === 'consent') {
      return `Руководителю ${employer}
от ${p1}

ПИСЬМЕННОЕ СОГЛАСИЕ РОДИТЕЛЯ
на заключение трудового договора с несовершеннолетним
(в порядке ч. 3 ст. 63 Трудового кодекса РФ)

Я, ${p1}, являясь родителем (законным представителем) несовершеннолетнего(ей) ${p2}, настоящим даю письменное согласие на заключение с моим ребенком трудового договора для выполнения легкого труда в должности «${e1}» в ${employer}.

Трудовая деятельность будет осуществляться в свободное от получения образования время и без причинения вреда здоровью и ущерба освоению образовательной программы.

С условиями труда, графиком смен и требованиями статей 63, 70, 92, 94 и 266 Трудового кодекса РФ ознакомлен(а).

Дата: ${dateFormatted}
Подпись родителя: _______________ / ${p1} /`;
    }

    if (docType === 'internship') {
      return `Руководителю ${employer}
от ${p1}

ЗАЯВЛЕНИЕ
об оформлении трудового договора и оплате фактически отработанного времени
(на основании ст. 16, 67, 70 и 136 Трудового кодекса РФ)

С ${dateFormatted} я был(а) фактически допущен(а) к выполнению трудовых обязанностей в ${employer} в должности «${e1}». Общий объем фактически отработанного времени составил: ${p2}.

В нарушение требований ст. 67 Трудового кодекса РФ письменный трудовой договор со мной до настоящего времени не оформлен, а выполненная работа необоснованно названа «неоплачиваемой стажировкой».

Напоминаю, что согласно ч. 2 ст. 67 ТК РФ трудовой договор, не оформленный в письменной форме, считается заключенным, если работник приступил к работе с ведома или по поручению работодателя. Кроме того, в силу ч. 4 ст. 70 ТК РФ испытательный срок для лиц моложе 18 лет запрещен.

ТРЕБУЮ:
1. Оформить со мной трудовой договор в письменной форме в двух экземплярах со дня фактического допуска к работе.
2. Произвести оплату всех фактически отработанных смен в полном объеме в соответствии со ст. 136 ТК РФ.

Дата: ${dateFormatted}
Подпись работника: _______________ / ${p1} /`;
    }

    return `Руководителю ${employer}
от ${p1},
занимающего(ей) должность «${e1}»

ЗАЯВЛЕНИЕ
о предоставлении ежегодного основного оплачиваемого отпуска
(на основании ст. 267 Трудового кодекса РФ)

В соответствии со статьей 267 Трудового кодекса РФ работникам в возрасте до восемнадцати лет ежегодный основной оплачиваемый отпуск предоставляется продолжительностью 31 календарный день в удобное для них время.

На основании изложенного прошу предоставить мне ежегодный основной оплачиваемый отпуск продолжительностью 31 календарный день с ${p2}.

Дата: ${dateFormatted}
Подпись работника: _______________ / ${p1} /`;
  }, [docType, docEmployer, docPerson1, docPerson2, docExtra1, docDate]);

  const buildDocumentText = useCallback(() => documentText, [documentText]);

  const downloadTxt = () => {
    const blob = new Blob([documentText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Документ_ПравоПодростка_ТК_РФ.txt';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Файл документа скачан на устройство');
  };

  // Шкала прав и финансовый симулятор
  const [selectedAgeRadar, setSelectedAgeRadar] = useState(14);
  const [financeScenario, setFinanceScenario] = useState('card14');

  // Модальное окно разбора ловушки
  const [activeTrap, setActiveTrap] = useState(null);

  useEffect(() => {
    if (!activeTrap && !pendingConsentAction && !showThemeMenu && !showChangelog) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveTrap(null);
        setPendingConsentAction(null);
        setShowThemeMenu(false);
        setShowChangelog(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTrap, pendingConsentAction, showThemeMenu, showChangelog]);

  const currentFinance = financeScenarios[financeScenario] || financeScenarios.card14;

  return (
    <div
      data-theme={theme}
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
      className="pp-app min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col relative antialiased transition-colors duration-300"
    >
      <StaticStyles />

      {/* Фоновый canvas */}
      <GradientASCII theme={theme} />

      {/* Шапка */}
      <header className="w-full bg-[#F5F5F7]/80 backdrop-blur-xl border-b border-black/[0.06] sticky top-0 z-40">
// ... existing code ...
      {/* Основное содержимое */}
      <main
        key={activeTab}
        className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 pp-tab-enter"
      >
        {/* Главная */}
        {activeTab === 'overview' && (
          <div className="space-y-10">
            <section className="relative py-1 sm:py-3 text-center">
// ... existing code ...
            {/* Быстрый обзор */}
            <div ref={videoTourRef} className="relative z-10">
              <SiteVideoTour
                onNavigate={navigateTo}
                theme={theme}
              />
            </div>

            {/* Карусель разделов */}
            <section className="relative z-10">
              <FlexCarousel
                items={carouselModules}
                onSelectModule={handleOpenCarouselModule}
                theme={theme}
              />
            </section>

            {/* Чек-лист */}
            <section className="bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
// ... existing code ...
            {/* Частые вопросы */}
            <section className="bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
// ... existing code ...
            {/* План обновлений */}
            <section className="bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
// ... existing code ...
            {/* Нижний призыв к проверке */}
            <section className="bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.03)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
// ... existing code ...
        {/* Калькулятор подработки */}
        {activeTab === 'calculator' && (
          <div className="space-y-6">
// ... existing code ...
        {/* Конструктор документов */}
        {activeTab === 'documents' && (
          <div className="bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_2px_16px_rgba(0,0,0,0.03)]">
// ... existing code ...
        {/* Шкала прав и финансы */}
        {activeTab === 'radar' && (
          <div className="space-y-6">
// ... existing code ...
        {/* Ловушки работодателей */}
        {activeTab === 'traps' && (
          <div className="space-y-6">
// ... existing code ...
        {/* Полезные официальные источники */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
// ... existing code ...
        {/* Политика конфиденциальности */}
        {activeTab === 'privacy' && (
          <div className="space-y-6">
// ... existing code ...
                    {sec.hasContactEmail && (
                      <div className="pt-2 space-y-2.5">
                        {SUPPORT_EMAILS.map((email) => (
                          <div key={email} className="flex flex-wrap items-center gap-2.5">
                            <a
                              href={getSupportMailto(email)}
                              className="inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-[#0071E3]/10 text-[#0071E3] font-semibold text-sm px-4 py-2.5 rounded-full transition-colors"
                            >
                              <Mail className="w-4 h-4" />
                              <span>{email}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => copyText(email, 'Адрес электронной почты скопирован')}
                              className="pp-btn inline-flex items-center gap-1.5 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full cursor-pointer"
                            >
                              <Copy className="w-3.5 h-3.5" />
                              <span>Скопировать адрес</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </section>
// ... existing code ...
        {/* Страница 404 */}
        {activeTab === '404' && (
          <div className="space-y-10 py-4 sm:py-8">
// ... existing code ...
      {/* Окно Политики конфиденциальности перед инструментами */}
      {pendingConsentAction && (
        <div
// ... existing code ...
      {/* Окно разбора ловушки */}
      {activeTrap && (
        <div
// ... existing code ...
      {/* Переключатель тем */}
      <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5">
// ... existing code ...
      {/* Виджет обновлений */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
// ... existing code ...
      {/* Уведомление */}
      {toastMessage && (
        <div className="fixed bottom-20 right-5 z-50 bg-[#1D1D1F]/95 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-xl flex items-center gap-2 text-sm font-medium">
          <Check className="w-4 h-4 text-[#38BDF8]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Панель уведомлений по тройному клику на логотип */}
      {secretLogs.length > 0 && (
        <div className="fixed bottom-20 left-5 z-50 flex flex-col gap-2.5 max-w-[300px] sm:max-w-[330px]">
          {secretLogs.map((item) => (
            <div
              key={item.id}
              className="bg-white/95 backdrop-blur-2xl border border-[#0071E3]/25 rounded-2xl px-4 py-3 shadow-[0_12px_28px_-10px_rgba(0,113,227,0.28)] flex items-start gap-3 transition-all"
            >
              <span className="w-7 h-7 rounded-xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0 mt-0.5">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <div className="text-xs sm:text-sm leading-snug">
                <div className="font-semibold text-[#1D1D1F]">{item.title}</div>
                <div className="text-xs text-[#6E6E73] mt-0.5">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Подвал */}
      <footer className="relative z-10 bg-[#F5F5F7]/95 backdrop-blur-xl border-t border-black/[0.08] text-[#6E6E73]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-black/[0.07]">
            <div className="md:col-span-5 space-y-3">
              <button
                type="button"
                onClick={handleLogoClick}
                className="brand-logo-btn text-left cursor-pointer group"
              >
                <BrandLogo compact theme={theme} />
              </button>
              <p className="text-sm text-[#6E6E73] leading-relaxed max-w-md">
                Интерактивный веб-навигатор по трудовым и гражданским правам несовершеннолетних на
                основе главы 42 Трудового кодекса РФ и статьи 26 Гражданского кодекса РФ.
              </p>
              <p className="text-xs text-[#86868B] flex items-start gap-1.5 pt-1">
                <Info className="w-3.5 h-3.5 shrink-0 text-[#0071E3] mt-0.5" />
                <span>
                  Материалы сервиса носят справочно-просветительский характер и помогают быстро
                  ориентироваться в действующем законодательстве РФ.
                </span>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                Разделы сайта
              </div>
              <ul className="space-y-2 text-sm">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => navigateTo(item.id)}
                      className="text-[#6E6E73] hover:text-[#0071E3] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => navigateTo('privacy')}
                    className={`transition-colors cursor-pointer ${
                      activeTab === 'privacy'
                        ? 'text-[#0071E3] font-semibold'
                        : 'text-[#6E6E73] hover:text-[#0071E3]'
                    }`}
                  >
                    Политика конфиденциальности
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1D1D1F]">
                Поддержка и контакты
              </div>
              <p className="text-sm text-[#6E6E73]">
                Есть вопрос по работе навигатора или конфиденциальности? Напишите на почту:
              </p>

              <div className="space-y-2">
                {SUPPORT_EMAILS.map((email) => (
                  <div key={email} className="flex flex-wrap items-center gap-2">
                    <a
                      href={getSupportMailto(email)}
                      className="inline-flex items-center gap-2 bg-white border border-black/[0.08] hover:border-[#0071E3]/40 text-[#1D1D1F] font-medium text-sm px-3.5 py-2 rounded-xl transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#0071E3]" />
                      <span>{email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(email, 'Почта поддержки скопирована')}
                      className="p-2 bg-white border border-black/[0.08] hover:bg-black/[0.04] rounded-xl text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
                      title="Скопировать e-mail"
                      aria-label={`Скопировать ${email}`}
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <a
                  href={SUPPORT_ALL_MAILTO}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Написать письмо в поддержку</span>
                </a>
                <span className="opacity-30">•</span>
                <button
                  type="button"
                  onClick={() => navigateTo('404')}
                  className="inline-flex items-center gap-1 text-xs text-[#86868B] hover:text-[#0071E3] transition-colors cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Страница 404</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#86868B]">
            <div>© 2026 ПравоПодростка 14–17. Все права защищены.</div>
            <div className="flex flex-wrap items-center gap-4">
              <span>Правовая база: гл. 42 ТК РФ, ст. 26 ГК РФ</span>
              <button
                type="button"
                onClick={() => navigateTo('privacy')}
                className="text-[#6E6E73] hover:text-[#0071E3] underline underline-offset-2 transition-colors cursor-pointer"
              >
                Политика конфиденциальности
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
