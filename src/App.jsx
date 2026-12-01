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
  Clock,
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
    scroll-behavior: smooth;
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

  .pp-btn {
    position: relative;
    touch-action: manipulation;
    transition: transform 0.26s cubic-bezier(0.3, 1.5, 0.5, 1),
      box-shadow 0.22s ease,
      background-color 0.18s ease,
      border-color 0.18s ease,
      color 0.18s ease;
  }
  .pp-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 22px -10px rgba(0, 113, 227, 0.34);
  }
  .pp-btn:active {
    transform: translateY(0px) scale(0.965);
    transition-duration: 0.08s;
  }
  .pp-btn .pp-arrow {
    transition: transform 0.24s cubic-bezier(0.3, 1.5, 0.5, 1);
  }
  .pp-btn:hover .pp-arrow {
    transform: translateX(3px);
  }

  .pp-card-hover {
    transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.26s ease,
      border-color 0.2s ease;
  }
  .pp-card-hover:hover {
    transform: translateY(-3px);
    box-shadow: 0 16px 32px -16px rgba(15, 23, 42, 0.16);
  }

  .pp-tab-enter {
    animation: ppFadeUp 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes ppFadeUp {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .pp-hero-item {
    animation: ppHeroIn 0.52s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .pp-delay-1 { animation-delay: 0.05s; }
  .pp-delay-2 { animation-delay: 0.13s; }
  .pp-delay-3 { animation-delay: 0.21s; }
  .pp-delay-4 { animation-delay: 0.29s; }
  @keyframes ppHeroIn {
    from {
      opacity: 0;
      transform: translateY(16px) scale(0.985);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .pp-reveal {
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .pp-reveal.is-visible {
    opacity: 1;
    transform: translateY(0);
  }

  .pp-accordion {
    display: grid;
    grid-template-rows: 0fr;
    opacity: 0;
    transition: grid-template-rows 0.26s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
  }
  .pp-accordion.is-open {
    grid-template-rows: 1fr;
    opacity: 1;
  }
  .pp-accordion > div {
    overflow: hidden;
  }

  .pp-modal-backdrop {
    animation: ppBackdropIn 0.18s ease-out both;
  }
  .pp-modal-panel {
    animation: ppModalPop 0.26s cubic-bezier(0.22, 1.25, 0.36, 1) both;
  }
  .pp-popover-in {
    transform-origin: bottom center;
    animation: ppPopoverIn 0.22s cubic-bezier(0.22, 1.3, 0.36, 1) both;
  }
  .pp-toast-in {
    animation: ppToastSlide 0.28s cubic-bezier(0.22, 1.25, 0.36, 1) both;
  }
  @keyframes ppBackdropIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes ppModalPop {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  @keyframes ppPopoverIn {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.94);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
  @keyframes ppToastSlide {
    from {
      opacity: 0;
      transform: translateY(14px) scale(0.94);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .pp-scene-enter {
    animation: ppSceneSlide 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes ppSceneSlide {
    from {
      opacity: 0;
      transform: translateY(10px) scale(0.99);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .pp-pop-bounce {
    animation: ppPopBounce 0.34s cubic-bezier(0.3, 1.55, 0.5, 1) both;
  }
  @keyframes ppPopBounce {
    0% {
      opacity: 0;
      transform: translateY(8px) scale(0.92);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .pp-stamp-drop {
    animation: ppStampDrop 0.4s cubic-bezier(0.22, 1.4, 0.36, 1) both;
  }
  @keyframes ppStampDrop {
    0% {
      opacity: 0;
      transform: scale(1.65) rotate(-14deg);
    }
    70% {
      opacity: 1;
      transform: scale(0.94) rotate(-5deg);
    }
    100% {
      opacity: 1;
      transform: scale(1) rotate(-6deg);
    }
  }

  .pp-shake-alert {
    animation: ppShakeSoft 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }
  @keyframes ppShakeSoft {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-4px); }
    45% { transform: translateX(4px); }
    70% { transform: translateX(-2px); }
    85% { transform: translateX(2px); }
  }

  .pp-click-ring {
    animation: ppClickRing 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes ppClickRing {
    0% {
      transform: translate(-50%, -50%) scale(0.25);
      opacity: 0.85;
    }
    100% {
      transform: translate(-50%, -50%) scale(2.2);
      opacity: 0;
    }
  }

  .pp-caret {
    animation: ppCaretBlink 0.75s step-end infinite;
  }
  @keyframes ppCaretBlink {
    0%, 50% { opacity: 1; }
    50.01%, 100% { opacity: 0; }
  }

  .pp-typing-dot {
    animation: ppTypingBounce 0.9s ease-in-out infinite;
  }
  .pp-typing-dot-2 { animation-delay: 0.15s; }
  .pp-typing-dot-3 { animation-delay: 0.3s; }
  @keyframes ppTypingBounce {
    0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
    30% { transform: translateY(-4px); opacity: 1; }
  }

  .pp-dash-beam {
    stroke-dasharray: 7 6;
    animation: ppBeamFlow 0.5s linear infinite;
  }
  @keyframes ppBeamFlow {
    to { stroke-dashoffset: -26; }
  }

  .pp-shield-wave {
    animation: ppShieldWave 1.1s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  @keyframes ppShieldWave {
    0% {
      transform: scale(0.95);
      opacity: 0.65;
    }
    100% {
      transform: scale(1.65);
      opacity: 0;
    }
  }

  .pp-card-float {
    animation: ppCardFloat 3.6s ease-in-out infinite;
  }
  @keyframes ppCardFloat {
    0%, 100% { transform: translateY(0px) rotate(-0.6deg); }
    50% { transform: translateY(-6px) rotate(0.6deg); }
  }

  .pp-check-draw {
    stroke-dasharray: 24;
    stroke-dashoffset: 0;
    animation: ppCheckStroke 0.32s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  @keyframes ppCheckStroke {
    from { stroke-dashoffset: 24; }
    to { stroke-dashoffset: 0; }
  }

  .brand-logo-btn {
    transition: transform 0.32s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  .brand-logo-btn:active {
    transform: scale(0.96);
  }
  .brand-shield-svg {
    transition: transform 0.38s cubic-bezier(0.3, 1.6, 0.5, 1), filter 0.28s ease;
    transform-origin: center;
  }
  .brand-logo-btn:hover .brand-shield-svg {
    transform: translateY(-2px) scale(1.08) rotate(-3deg);
    filter: drop-shadow(0 6px 12px rgba(0, 113, 227, 0.28));
  }
  .brand-check-path {
    stroke-dasharray: 28;
    stroke-dashoffset: 0;
  }
  .brand-logo-btn:hover .brand-check-path {
    animation: pp-check-draw 0.52s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes pp-check-draw {
    0% { stroke-dashoffset: 28; }
    100% { stroke-dashoffset: 0; }
  }

  .traps-stage {
    position: relative;
    overflow: hidden;
    background: linear-gradient(180deg, #ffffff 0%, #f3f8ff 60%, #eaf3ff 100%);
  }
  .traps-stage .crowd-layer {
    position: relative;
    width: 100%;
    height: 290px;
    pointer-events: none;
  }
  .traps-stage .pw {
    position: absolute;
    left: 0;
    pointer-events: none;
  }
  .traps-stage .pe {
    width: 100%;
    height: 100%;
    will-change: transform;
    transform-origin: 50% 88%;
  }
  .traps-stage .hp {
    position: relative;
    width: 100%;
    height: 100%;
    transition: transform 0.45s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  .traps-stage .pw.hop .hp {
    transform: translateY(-18px) scale(1.05);
  }
  .traps-stage .pw img {
    display: block;
    width: 100%;
    height: 100%;
    transition: filter 0.4s ease;
  }
  .traps-stage .ok-badge {
    position: absolute;
    left: 62%;
    top: 8%;
    width: 24px;
    height: 24px;
    border-radius: 999px;
    background: #0071e3;
    box-shadow: 0 0 0 2.5px #fff, 0 6px 12px -4px rgba(0, 113, 227, 0.6);
    display: grid;
    place-items: center;
    transform: scale(0);
    transition: transform 0.4s cubic-bezier(0.3, 1.7, 0.5, 1);
  }
  .traps-stage .pw.done .ok-badge {
    transform: scale(1);
  }
  .traps-stage .tip-wrap {
    position: absolute;
    z-index: 12;
    left: 0;
    top: 0;
    pointer-events: none;
    will-change: transform;
  }
  .traps-stage .tbox {
    position: relative;
    transform: translate(-50%, -100%) scale(0);
    transform-origin: 50% 100%;
    opacity: 0;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    max-width: 320px;
    padding: 6px 12px 6px 7px;
    border-radius: 12px;
    background: #ffffff;
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 14px 32px -12px rgba(15, 23, 42, 0.25), 0 2px 6px rgba(15, 23, 42, 0.06);
    font-size: 12.5px;
    font-weight: 600;
    color: #1d1d1f;
    white-space: nowrap;
    transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1), opacity 0.22s ease;
  }
  .traps-stage .tbox.show {
    transform: translate(-50%, -100%) scale(1);
    opacity: 1;
  }
  .traps-stage .tbox.flip {
    transform: translate(-50%, -100%) scale(0.95) rotateX(85deg);
    opacity: 0.4;
  }
  .traps-stage .tg {
    display: inline-flex;
    align-items: center;
    height: 21px;
    padding: 0 7px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    flex-shrink: 0;
  }
  .traps-stage .tg.warn {
    color: #c2410c;
    background: #ffedd5;
  }
  .traps-stage .tg.danger {
    color: #b91c1c;
    background: #fee2e2;
  }
  .traps-stage .tg.ok {
    color: #15803d;
    background: #dcfce7;
  }
  .traps-stage .cbox {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 30px;
    padding: 0 12px 0 6px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.96);
    border: 1px solid rgba(0, 113, 227, 0.16);
    box-shadow: 0 10px 24px -10px rgba(0, 113, 227, 0.3);
    font-size: 12px;
    color: #1d1d1f;
    white-space: nowrap;
    transform: scale(0.85);
    opacity: 0;
    transition: transform 0.3s cubic-bezier(0.3, 1.6, 0.5, 1), opacity 0.2s ease;
  }
  .traps-stage .cbox.show {
    transform: scale(1);
    opacity: 1;
  }
  .traps-stage .cbox .lab {
    height: 20px;
    padding: 0 8px;
    border-radius: 999px;
    background: rgba(0, 113, 227, 0.1);
    color: #0071e3;
    font-size: 11px;
    font-weight: 600;
    line-height: 20px;
  }
  .traps-stage .btile {
    transition: transform 0.35s cubic-bezier(0.3, 1.6, 0.5, 1);
  }
  .traps-stage .btile.pulse {
    transform: scale(1.13);
  }

  .pp-app[data-theme="dark"] {
    background-color: #070B14;
    color: #F8FAFC;
    color-scheme: dark;
  }
  .pp-app[data-theme="dark"] header {
    background-color: rgba(7, 11, 20, 0.88) !important;
    border-color: rgba(255, 255, 255, 0.09) !important;
  }
  .pp-app[data-theme="dark"] footer {
    background-color: rgba(7, 11, 20, 0.94) !important;
    border-color: rgba(255, 255, 255, 0.09) !important;
    color: #94A3B8 !important;
  }
  .pp-app[data-theme="dark"] .bg-white,
  .pp-app[data-theme="dark"] .bg-white\\/95,
  .pp-app[data-theme="dark"] .bg-white\\/90,
  .pp-app[data-theme="dark"] .bg-white\\/85 {
    background-color: #0F172A !important;
  }
  .pp-app[data-theme="dark"] .bg-\\[\\#F5F5F7\\],
  .pp-app[data-theme="dark"] .bg-\\[\\#F5F5F7\\]\\/95,
  .pp-app[data-theme="dark"] .bg-\\[\\#F5F5F7\\]\\/90,
  .pp-app[data-theme="dark"] .bg-\\[\\#F5F5F7\\]\\/85,
  .pp-app[data-theme="dark"] .bg-\\[\\#F5F5F7\\]\\/80 {
    background-color: #162032 !important;
  }
  .pp-app[data-theme="dark"] .bg-black\\/\\[0\\.045\\] {
    background-color: rgba(255, 255, 255, 0.07) !important;
  }
  .pp-app[data-theme="dark"] .text-\\[\\#1D1D1F\\],
  .pp-app[data-theme="dark"] .text-\\[\\#1D1D1F\\]\\/90,
  .pp-app[data-theme="dark"] .text-\\[\\#1D1D1F\\]\\/85 {
    color: #F8FAFC !important;
  }
  .pp-app[data-theme="dark"] .text-\\[\\#6E6E73\\],
  .pp-app[data-theme="dark"] .text-\\[\\#86868B\\] {
    color: #94A3B8 !important;
  }
  .pp-app[data-theme="dark"] .text-\\[\\#0071E3\\] {
    color: #60A5FA !important;
  }
  .pp-app[data-theme="dark"] .border-black\\/\\[0\\.06\\],
  .pp-app[data-theme="dark"] .border-black\\/\\[0\\.07\\],
  .pp-app[data-theme="dark"] .border-black\\/\\[0\\.08\\],
  .pp-app[data-theme="dark"] .border-black\\/10,
  .pp-app[data-theme="dark"] .border-black\\/\\[0\\.05\\],
  .pp-app[data-theme="dark"] .border-black\\/\\[0\\.04\\],
  .pp-app[data-theme="dark"] .divide-black\\/\\[0\\.06\\] > :not([hidden]) ~ :not([hidden]),
  .pp-app[data-theme="dark"] .divide-black\\/\\[0\\.07\\] > :not([hidden]) ~ :not([hidden]) {
    border-color: rgba(255, 255, 255, 0.1) !important;
  }
  .pp-app[data-theme="dark"] .bg-\\[\\#F2FBF5\\] {
    background-color: rgba(16, 185, 129, 0.13) !important;
    border-color: rgba(52, 211, 153, 0.32) !important;
  }
  .pp-app[data-theme="dark"] .text-\\[\\#1B873F\\] {
    color: #34D399 !important;
  }
  .pp-app[data-theme="dark"] .bg-\\[\\#FFF5F5\\] {
    background-color: rgba(244, 63, 94, 0.14) !important;
    border-color: rgba(251, 113, 133, 0.35) !important;
  }
  .pp-app[data-theme="dark"] .text-\\[\\#D70015\\],
  .pp-app[data-theme="dark"] .text-\\[\\#FF3B30\\] {
    color: #FB7185 !important;
  }
  .pp-app[data-theme="dark"] input,
  .pp-app[data-theme="dark"] select {
    color: #F8FAFC !important;
    background-color: #0F172A !important;
    border-color: rgba(255, 255, 255, 0.18) !important;
    color-scheme: dark;
  }
  .pp-app[data-theme="dark"] select option {
    background-color: #0F172A !important;
    color: #F8FAFC !important;
  }
  .pp-app[data-theme="dark"] .traps-stage {
    background: linear-gradient(180deg, #0D1526 0%, #091120 60%, #070D19 100%);
    border-color: rgba(255, 255, 255, 0.1) !important;
  }
  .pp-app[data-theme="dark"] .traps-stage .tbox,
  .pp-app[data-theme="dark"] .traps-stage .cbox {
    background: #0F172A;
    border-color: rgba(96, 165, 250, 0.25);
    color: #F8FAFC;
  }
  .pp-app[data-theme="dark"] .traps-stage .cbox .lab {
    background: rgba(96, 165, 250, 0.16);
    color: #60A5FA;
  }
  .pp-app[data-theme="dark"] .traps-stage .btile {
    box-shadow: 0 0 0 5px rgba(15, 23, 42, 0.9), 0 14px 28px -10px rgba(0, 113, 227, 0.85);
  }

  .pp-app[data-theme="colorblind"] .text-\\[\\#0071E3\\] {
    color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] .bg-\\[\\#0071E3\\] {
    background-color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] .bg-\\[\\#F2FBF5\\] {
    background-color: #EEF6FF !important;
    border-color: #005AB5 !important;
    border-width: 2px !important;
    border-style: solid !important;
  }
  .pp-app[data-theme="colorblind"] .text-\\[\\#1B873F\\] {
    color: #005AB5 !important;
  }
  .pp-app[data-theme="colorblind"] .bg-\\[\\#FFF5F5\\] {
    background-color: #FFF4EB !important;
    border-color: #C85000 !important;
    border-width: 2px !important;
    border-style: dashed !important;
  }
  .pp-app[data-theme="colorblind"] .text-\\[\\#D70015\\],
  .pp-app[data-theme="colorblind"] .text-\\[\\#FF3B30\\] {
    color: #C85000 !important;
  }
  .pp-app[data-theme="colorblind"] .traps-stage .tg.ok {
    color: #005AB5;
    background: #DBEAFE;
  }
  .pp-app[data-theme="colorblind"] .traps-stage .tg.danger,
  .pp-app[data-theme="colorblind"] .traps-stage .tg.warn {
    color: #9A3412;
    background: #FFEDD5;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .pp-btn,
    .pp-btn .pp-arrow,
    .pp-card-hover,
    .pp-reveal,
    .pp-accordion,
    .brand-shield-svg,
    .brand-check-path,
    .pp-tab-enter,
    .pp-hero-item,
    .pp-scene-enter,
    .pp-pop-bounce,
    .pp-stamp-drop,
    .pp-shake-alert,
    .pp-click-ring,
    .pp-typing-dot,
    .pp-dash-beam,
    .pp-shield-wave,
    .pp-card-float,
    .pp-check-draw,
    .pp-modal-backdrop,
    .pp-modal-panel,
    .pp-popover-in,
    .pp-toast-in {
      animation: none !important;
      transition: none !important;
      opacity: 1 !important;
      transform: none !important;
    }
  }
`;

const readStorage = (key, fallback = null) => {
  try {
    const val = localStorage.getItem(key);
    return val === null ? fallback : val;
  } catch {
    return fallback;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // ignore
  }
};

const removeStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
};

const fastHash2D = (x, y) => {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

const StaticStyles = React.memo(function StaticStyles() {
  return <style>{GLOBAL_STYLES}</style>;
});

const ScrollProgressBar = React.memo(function ScrollProgressBar({ accent }) {
  const barRef = useRef(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left will-change-transform"
        style={{ backgroundColor: accent, transform: 'scaleX(0)' }}
      />
    </div>
  );
});

function RevealSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0] && entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`pp-reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

const BrandLogo = React.memo(function BrandLogo({ compact = false, theme = 'light' }) {
  const accent = theme === 'colorblind' ? '#005AB5' : theme === 'dark' ? '#60A5FA' : '#0071E3';
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 44 48"
        className={`brand-shield-svg ${compact ? 'w-7 h-8 shrink-0' : 'w-8 h-9 shrink-0'}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M22 3L6 9.5V22.5C6 33.4 12.8 42.1 22 45C31.2 42.1 38 33.4 38 22.5V9.5L22 3Z"
          stroke={accent}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          className="brand-check-path"
          d="M15 24.5L20 29.5L30.5 18.5"
          stroke={accent}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          style={{ color: accent }}
          className={`font-extrabold tracking-tight transition-colors ${
            compact ? 'text-[17px]' : 'text-[20px]'
          }`}
        >
          14–17
        </span>
        <span
          style={{ color: accent }}
          className={`font-bold tracking-[0.04em] uppercase mt-0.5 transition-colors ${
            compact ? 'text-[8.5px]' : 'text-[9.5px]'
          }`}
        >
          ПРАВОПОДРОСТКА
        </span>
      </div>
    </div>
  );
});

const GradientASCII = React.memo(function GradientASCII({
  colors = ['#0071E3', '#0284C7', '#38BDF8', '#7DD3FC'],
  shape = 'horizon',
  characters = ' =+xX0S8#@',
  cellSize = 18,
  density = 0.8,
  glyphOpacity = 0.5,
  flicker = 0.2,
  softness = 0.5,
  scale = 1,
  flow = 0.5,
  speed = 1,
  gradientOpacity = 0.9,
  grain = 0.08,
  mouseInteraction = true,
  scrambleRadius = 0.1,
  clickEffect = 'wave',
  intro = true,
  theme = 'light'
}) {
  const canvasRef = useRef(null);
  const colorsKey = colors.join(',');
  const lightMode = theme !== 'dark';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let resizeRaf = 0;
    let isPageVisible = !document.hidden;
    let width = window.innerWidth || 0;
    let height = window.innerHeight || 0;
    let cols = 0;
    let rows = 0;
    let isMobile = width < 768;
    let effectiveCellSize = isMobile ? Math.max(24, cellSize + 6) : cellSize;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
    let lastRenderTs = 0;
    let minFrameDelta = isMobile ? 58 : 38;

    const parsedColors = colorsKey.split(',').map((hex) => {
      const clean = hex.trim().replace('#', '');
      const num = parseInt(clean, 16) || 0x0071e3;
      return {
        r: (num >> 16) & 255,
        g: (num >> 8) & 255,
        b: num & 255
      };
    });

    const LUT_SIZE = 32;
    const colorLut = new Uint8Array((LUT_SIZE + 1) * 3);
    for (let i = 0; i <= LUT_SIZE; i++) {
      const t = i / LUT_SIZE;
      const scaled = t * (parsedColors.length - 1);
      const idx = Math.max(0, Math.min(parsedColors.length - 1, Math.floor(scaled)));
      const nextIdx = Math.min(parsedColors.length - 1, idx + 1);
      const frac = scaled - idx;
      const c1 = parsedColors[idx] || parsedColors[0];
      const c2 = parsedColors[nextIdx] || c1;
      colorLut[i * 3] = Math.round(c1.r + (c2.r - c1.r) * frac);
      colorLut[i * 3 + 1] = Math.round(c1.g + (c2.g - c1.g) * frac);
      colorLut[i * 3 + 2] = Math.round(c1.b + (c2.b - c1.b) * frac);
    }

    const mouse = { x: -9999, y: -9999, active: false };
    const waves = [];
    const startTime = performance.now();
    let cellRands = new Float32Array(0);
    let colWaves = new Float32Array(0);
    let cachedBgGrad = null;
    let cachedRadialGrad = null;

    const buildGradients = () => {
      if (width <= 0 || height <= 0) return;
      const bgGrad = ctx.createLinearGradient(0, 0, width * 0.5, height);
      if (lightMode) {
        bgGrad.addColorStop(0, '#F5F5F7');
        bgGrad.addColorStop(0.5, '#F2F7FC');
        bgGrad.addColorStop(1, '#F5F5F7');
      } else {
        bgGrad.addColorStop(0, '#070B14');
        bgGrad.addColorStop(0.5, '#0A1222');
        bgGrad.addColorStop(1, '#070B14');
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
      if (lightMode) {
        radial.addColorStop(0, `rgba(56, 189, 248, ${(0.14 * gradientOpacity).toFixed(3)})`);
        radial.addColorStop(0.45, `rgba(0, 113, 227, ${(0.07 * gradientOpacity).toFixed(3)})`);
        radial.addColorStop(1, 'rgba(245, 245, 247, 0)');
      } else {
        radial.addColorStop(0, `rgba(56, 189, 248, ${(0.16 * gradientOpacity).toFixed(3)})`);
        radial.addColorStop(0.45, `rgba(0, 113, 227, ${(0.11 * gradientOpacity).toFixed(3)})`);
        radial.addColorStop(1, 'rgba(7, 11, 20, 0)');
      }
      cachedRadialGrad = radial;
    };

    const resize = () => {
      width = window.innerWidth || 0;
      height = window.innerHeight || 0;
      if (width <= 0 || height <= 0) return;
      isMobile = width < 768;
      effectiveCellSize = isMobile ? Math.max(24, cellSize + 6) : cellSize;
      minFrameDelta = isMobile ? 58 : 38;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${Math.max(
        10,
        Math.floor(effectiveCellSize * 0.7)
      )}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      buildGradients();

      cols = Math.ceil(width / effectiveCellSize) + 1;
      rows = Math.ceil(height / effectiveCellSize) + 1;
      cellRands = new Float32Array(cols * rows);
      colWaves = new Float32Array(cols);
      for (let r = 0; r < rows; r++) {
        const offset = r * cols;
        for (let c = 0; c < cols; c++) {
          cellRands[offset + c] = fastHash2D(c, r);
        }
      }
    };

    const onResize = () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        resizeRaf = 0;
        resize();
        if (prefersReducedMotion) render(performance.now());
      });
    };

    const handleMouseMove = (e) => {
      if (!mouseInteraction || isMobile) return;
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
        lastRenderTs = 0;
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
      if (!prefersReducedMotion && lastRenderTs !== 0 && now - lastRenderTs < minFrameDelta) {
        animId = requestAnimationFrame(render);
        return;
      }
      lastRenderTs = now;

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
      const scramblePxSq = scramblePx * scramblePx;
      const charCount = characters.length;
      const invSoft = 1 / (0.28 + softness * 0.24);
      const flow1 = elapsed * flow * 1.3;
      const flow2 = elapsed * flow * 0.9;
      const flickerBase = elapsed * 4.2;
      const grainStep = Math.floor(elapsed * 8);
      const mouseTick = Math.floor(now * 0.02);
      const halfCell = effectiveCellSize * 0.5;
      const invW = 1 / width;
      const invH = 1 / height;

      for (let w = waves.length - 1; w >= 0; w--) {
        if ((now - waves[w].birth) / 1000 > 2.2) waves.splice(w, 1);
      }
      const hasWaves = waves.length > 0;
      const useMouse = mouse.active && mouseInteraction && !isMobile;

      for (let c = 0; c < cols; c++) {
        const nx = (c * effectiveCellSize + halfCell) * invW;
        colWaves[c] =
          0.33 +
          Math.sin(nx * 4.5 * scale + flow1) * 0.08 +
          Math.cos(nx * 8.0 * scale - flow2) * 0.04;
      }

      let lastFill = '';

      for (let r = 0; r < rows; r++) {
        const py = r * effectiveCellSize + halfCell;
        const ny = py * invH;
        const rowOffset = r * cols;

        for (let c = 0; c < cols; c++) {
          const cellRand = cellRands[rowOffset + c];
          if (cellRand > density) continue;

          const px = c * effectiveCellSize + halfCell;
          let fieldVal = 0;

          if (shape === 'horizon') {
            const dist = (ny - colWaves[c]) * invSoft;
            fieldVal = Math.exp(-(dist * dist));
          } else {
            fieldVal = 0.5 + 0.5 * Math.sin((px * invW + ny) * 6 * scale + elapsed * flow);
          }

          let waveBoost = 0;
          if (hasWaves) {
            for (let w = 0; w < waves.length; w++) {
              const age = (now - waves[w].birth) / 1000;
              const radius = age * 460;
              const dClick = Math.hypot(px - waves[w].x, py - waves[w].y);
              const diff = (dClick - radius) / 65;
              const ring = Math.exp(-(diff * diff)) * (1 - age / 2.2);
              if (ring > waveBoost) waveBoost = ring;
            }
          }

          let mouseBoost = 0;
          if (useMouse) {
            const dxm = px - mouse.x;
            const dym = py - mouse.y;
            const distSq = dxm * dxm + dym * dym;
            if (distSq < scramblePxSq) {
              mouseBoost = 1 - Math.sqrt(distSq) / scramblePx;
            }
          }

          const flickerDelta =
            flicker > 0
              ? (Math.sin(flickerBase + cellRand * 25) * 0.5 + 0.5) * flicker * 0.22
              : 0;
          const grainNoise = grain > 0 ? (fastHash2D(c + grainStep, r) - 0.5) * grain : 0;

          const rawIntensity =
            fieldVal + waveBoost * 0.7 + mouseBoost * 0.5 - flickerDelta + grainNoise;
          if (!Number.isFinite(rawIntensity)) continue;
          const intensity = rawIntensity < 0 ? 0 : rawIntensity > 1 ? 1 : rawIntensity;
          if (intensity < 0.06) continue;

          let charIdx = Math.floor(intensity * (charCount - 1));
          if (mouseBoost > 0.15 || waveBoost > 0.2) {
            charIdx = Math.max(1, Math.floor(fastHash2D(c + mouseTick, r) * (charCount - 1)));
          }

          const ch = characters[charIdx] || '+';
          if (ch === ' ') continue;

          const lutIdx = Math.min(LUT_SIZE, Math.floor(intensity * 1.1 * LUT_SIZE)) * 3;
          const qAlpha = Math.round(Math.min(0.85, intensity * glyphOpacity * introFactor) * 20) / 20;
          if (qAlpha <= 0) continue;
          const fill = `rgba(${colorLut[lutIdx]},${colorLut[lutIdx + 1]},${colorLut[lutIdx + 2]},${qAlpha})`;
          if (fill !== lastFill) {
            ctx.fillStyle = fill;
            lastFill = fill;
          }
          ctx.fillText(ch, px, py);
        }
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    resize();
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    animId = requestAnimationFrame(render);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', onResize);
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
    lightMode
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
      aria-hidden="true"
    />
  );
});

const TechText = React.memo(function TechText({
  text = 'ПРАВО 14–17',
  fontWeight = 700,
  fontSize = 168,
  dashLength = 5,
  dashGap = 2.5,
  specks = 15,
  clickKick = true,
  letterSpacing = -0.04,
  accentColor = '#0071E3',
  reach = 210,
  softness = 0.7,
  strokeWidth = 1.8,
  speed = 1,
  bounce = 0.4,
  selection = true,
  labels = true,
  color = '#1D1D1F',
  draggable = true,
  sweep = true,
  theme = 'light'
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const isDark = theme === 'dark';
    const isCB = theme === 'colorblind';
    const resolvedAccent = isCB ? '#005AB5' : isDark ? '#60A5FA' : accentColor;
    const resolvedStroke = isDark ? 'rgba(248, 250, 252, 0.78)' : color;
    const resolvedFill = isDark ? '#0B1221' : '#FFFFFF';
    const resolvedHoverFill = isDark ? '#152544' : '#EBF5FF';

    let width = container.clientWidth || 960;
    let height = container.clientHeight || 280;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);

    let letters = [];
    let particles = [];
    let draggedIndex = -1;
    let dragOffset = { x: 0, y: 0 };
    const pointer = { x: -9999, y: -9999, active: false };
    let sweepProgress = -0.3;
    let animId = 0;
    let isInViewport = true;
    let isMounted = true;

    const canvasFontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif";

    const buildLayout = () => {
      if (!isMounted) return;
      width = Math.max(240, container.clientWidth || 960);
      height = Math.max(120, container.clientHeight || 280);
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const charFactor = Math.max(3.5, text.length * 0.68);
      const responsiveSize = Math.min(fontSize, Math.max(34, Math.floor(width / charFactor)));
      ctx.font = `${fontWeight} ${responsiveSize}px ${canvasFontFamily}`;

      const chars = Array.from(text);
      const spacingPx = responsiveSize * letterSpacing;
      const widths = chars.map((ch) => {
        if (ch === '–' || ch === '-') return responsiveSize * 0.56;
        return ctx.measureText(ch).width;
      });
      const totalWidth =
        widths.reduce((acc, w) => acc + w, 0) + spacingPx * Math.max(0, chars.length - 1);

      let cursorX = (width - totalWidth) / 2;
      const baseY = height * 0.65;

      letters = chars.map((ch, idx) => {
        const w = widths[idx];
        const centerX = cursorX + w / 2;
        cursorX += w + spacingPx;
        return {
          ch,
          isDash: ch === '–' || ch === '-',
          width: w,
          height: responsiveSize * 0.74,
          fontSize: responsiveSize,
          homeX: centerX,
          homeY: baseY,
          x: centerX,
          y: baseY,
          vx: 0,
          vy: 0,
          angle: 0,
          vAngle: 0
        };
      });

      particles = Array.from({ length: specks }, (_, i) => ({
        x: (i * 97) % Math.max(100, Math.floor(width)),
        y: (i * 53) % Math.max(80, Math.floor(height)),
        r: (i % 2) + 1.4,
        phase: i * 0.8
      }));
    };

    buildLayout();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (isMounted) {
          buildLayout();
          if (prefersReducedMotion) animate(performance.now());
        }
      });
    }
    window.addEventListener('resize', buildLayout);

    const getLocalCoords = (e) => {
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches && e.touches[0];
      const clientX = touch ? touch.clientX : e.clientX;
      const clientY = touch ? touch.clientY : e.clientY;
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onPointerDown = (e) => {
      const pt = getLocalCoords(e);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;

      for (let i = letters.length - 1; i >= 0; i--) {
        const l = letters[i];
        if (l.ch === ' ') continue;
        if (
          Math.abs(pt.x - l.x) <= l.width * 0.58 &&
          Math.abs(pt.y - (l.y - l.height * 0.4)) <= l.height * 0.65
        ) {
          if (draggable) {
            draggedIndex = i;
            dragOffset = { x: pt.x - l.x, y: pt.y - l.y };
          }
          if (clickKick) {
            l.vy -= 11 * bounce;
            l.vx += (Math.random() - 0.5) * 9 * bounce;
            l.vAngle += (Math.random() - 0.5) * 0.14;
          }
          break;
        }
      }
    };

    const onPointerMove = (e) => {
      const pt = getLocalCoords(e);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
      if (draggedIndex >= 0 && letters[draggedIndex]) {
        letters[draggedIndex].x = pt.x - dragOffset.x;
        letters[draggedIndex].y = pt.y - dragOffset.y;
        letters[draggedIndex].vx = 0;
        letters[draggedIndex].vy = 0;
      }
    };

    const onPointerUp = () => {
      draggedIndex = -1;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      draggedIndex = -1;
    };

    canvas.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove, { passive: true });
    window.addEventListener('mouseup', onPointerUp);
    canvas.addEventListener('mouseleave', onPointerLeave);
    canvas.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    let lastNow = performance.now();

    const drawDashShape = (l, doFill, doStroke) => {
      const barW = l.fontSize * 0.36;
      const barH = Math.max(7, l.fontSize * 0.115);
      const centerY = -l.height * 0.46;
      const rx = barH * 0.25;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(-barW / 2, centerY - barH / 2, barW, barH, rx);
      } else {
        ctx.rect(-barW / 2, centerY - barH / 2, barW, barH);
      }
      if (doFill) ctx.fill();
      if (doStroke) ctx.stroke();
    };

    const animate = (now) => {
      if (!isInViewport || document.hidden) {
        animId = 0;
        return;
      }

      const dt = Math.min(0.033, Math.max(0, (now - lastNow) / 1000)) * speed;
      lastNow = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const py = p.y + Math.sin(now * 0.0018 + p.phase) * 5;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 113, 227, 0.28)' : 'rgba(56, 189, 248, 0.35)';
        ctx.beginPath();
        ctx.arc(p.x, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (sweep && !prefersReducedMotion) {
        sweepProgress += dt * 0.4;
        if (sweepProgress > 1.35) sweepProgress = -0.35;
      }

      const springK = 140 * (1 - softness * 0.45);
      const damping = 11;
      const baseFontSize = letters.length > 0 ? letters[0].fontSize : fontSize;
      const mainFont = `${fontWeight} ${baseFontSize}px ${canvasFontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      for (let idx = 0; idx < letters.length; idx++) {
        const l = letters[idx];
        if (l.ch === ' ') continue;

        if (idx !== draggedIndex) {
          let targetX = l.homeX;
          let targetY = l.homeY;
          if (pointer.active) {
            const dx = l.homeX - pointer.x;
            const dy = l.homeY - l.height * 0.35 - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < reach * reach && distSq > 1) {
              const dist = Math.sqrt(distSq);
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
        ctx.setLineDash([dashLength, dashGap]);
        ctx.lineWidth = outerStrokeW;
        ctx.strokeStyle = isHovered ? resolvedAccent : resolvedStroke;
        ctx.lineJoin = 'round';
        if (isHovered) {
          ctx.shadowColor = 'rgba(0, 113, 227, 0.25)';
          ctx.shadowBlur = 10;
        }

        if (l.isDash) {
          drawDashShape(l, false, true);
          ctx.shadowBlur = 0;
          ctx.fillStyle = isHovered ? resolvedHoverFill : resolvedFill;
          drawDashShape(l, true, false);
        } else {
          ctx.strokeText(l.ch, 0, 0);
          ctx.shadowBlur = 0;
          ctx.fillStyle = isHovered ? resolvedHoverFill : resolvedFill;
          ctx.fillText(l.ch, 0, 0);
        }

        if (sweep && !prefersReducedMotion) {
          const normX = l.x / Math.max(1, width);
          const distSweep = Math.abs(normX - sweepProgress);
          if (distSweep < 0.14) {
            const alpha = (1 - distSweep / 0.14) * 0.85;
            ctx.setLineDash([]);
            ctx.lineWidth = outerStrokeW;
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
              : `rgba(0, 113, 227, ${alpha.toFixed(3)})`;
            if (l.isDash) {
              drawDashShape(l, false, true);
              ctx.fillStyle = isHovered ? resolvedHoverFill : resolvedFill;
              drawDashShape(l, true, false);
            } else {
              ctx.strokeText(l.ch, 0, 0);
              ctx.fillStyle = isHovered ? resolvedHoverFill : resolvedFill;
              ctx.fillText(l.ch, 0, 0);
            }
          }
        }

        if ((selection || labels) && (isHovered || idx === draggedIndex)) {
          ctx.setLineDash([3, 3]);
          ctx.lineWidth = 1;
          ctx.strokeStyle = isDark ? 'rgba(96, 165, 250, 0.7)' : 'rgba(0, 113, 227, 0.65)';
          const boxW = l.width + 12;
          const boxH = l.height + 16;
          ctx.strokeRect(-boxW / 2, -l.height - 4, boxW, boxH);
          if (labels) {
            ctx.setLineDash([]);
            ctx.font = '600 10px ui-monospace, monospace';
            ctx.fillStyle = resolvedAccent;
            ctx.fillText(`0${idx + 1}`, 0, -l.height - 9);
          }
        }

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(animate);
      }
    };

    const resumeIfVisible = () => {
      if (isInViewport && !document.hidden && !animId && !prefersReducedMotion) {
        lastNow = performance.now();
        animId = requestAnimationFrame(animate);
      }
    };

    let observer = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isInViewport =
            entries[0] && typeof entries[0].isIntersecting === 'boolean'
              ? entries[0].isIntersecting
              : true;
          resumeIfVisible();
        },
        { threshold: 0.05 }
      );
      observer.observe(container);
    }

    document.addEventListener('visibilitychange', resumeIfVisible);
    animId = requestAnimationFrame(animate);

    return () => {
      isMounted = false;
      if (animId) cancelAnimationFrame(animId);
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', resumeIfVisible);
      window.removeEventListener('resize', buildLayout);
      canvas.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      canvas.removeEventListener('mouseleave', onPointerLeave);
      canvas.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
    };
  }, [
    text,
    fontWeight,
    fontSize,
    dashLength,
    dashGap,
    specks,
    clickKick,
    letterSpacing,
    accentColor,
    reach,
    softness,
    strokeWidth,
    speed,
    bounce,
    selection,
    labels,
    color,
    draggable,
    sweep,
    theme
  ]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[120px] sm:h-[155px] lg:h-[182px] relative select-none cursor-grab active:cursor-grabbing"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
});

const TOUR_SCENARIOS = [
  {
    id: 'calculator',
    tabLabel: 'Калькулятор ТК РФ',
    targetTab: 'calculator',
    cta: 'Проверить свою вакансию'
  },
  {
    id: 'documents',
    tabLabel: 'Конструктор документов',
    targetTab: 'documents',
    cta: 'Собрать документ'
  },
  {
    id: 'radar',
    tabLabel: 'Права 14–18 и карта',
    targetTab: 'radar',
    cta: 'Открыть шкалу прав'
  },
  {
    id: 'traps',
    tabLabel: 'Ловушки работодателей',
    targetTab: 'traps',
    cta: 'Разобрать все 5 ловушек'
  }
];

const TOUR_CALC_VIOLATIONS = [
  {
    law: 'Ст. 94 ТК РФ',
    text: 'Смена 6 ч превышает лимит 4 ч в день в учебное время.'
  },
  {
    law: 'Ст. 92 ТК РФ',
    text: 'Нагрузка 24 ч превышает норму 17,5 ч в неделю для 16 лет.'
  },
  {
    law: 'Ч. 4 ст. 70 ТК РФ',
    text: 'Испытательный срок до 18 лет прямо запрещён законом.'
  }
];

const TOUR_DOC_DATA = {
  org: 'ИП Спуркисян А.А.',
  child: 'Клапонисян Максим, 15 лет',
  role: 'бариста (выходные и после уроков)'
};

const TOUR_RADAR_MILESTONES = [
  {
    age: 14,
    law: 'Ч. 3 ст. 63 ТК • Ст. 26 ГК РФ',
    title: '14 лет — Паспорт, лёгкий труд и своя карта',
    points: [
      'До 2,5 ч/день в учёбу и до 4 ч в каникулы с согласия родителя',
      'Самостоятельное распоряжение зарплатой, вкладом и картой 14+'
    ]
  },
  {
    age: 16,
    law: 'Ч. 1 ст. 63 ТК • Ст. 27 ГК РФ',
    title: '16 лет — Самостоятельный договор и эмансипация',
    points: [
      'Заключение трудового договора без согласия родителей (до 4 ч / 7 ч)',
      'Право на эмансипацию — полную дееспособность до 18 лет'
    ]
  },
  {
    age: 18,
    law: 'Ст. 21 ГК • Ст. 91 ТК РФ',
    title: '18 лет — Полная гражданская дееспособность',
    points: [
      'Совершение любых гражданских сделок без ограничений',
      'Стандартная 40-часовая рабочая неделя без возрастных лимитов'
    ]
  }
];

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);

const SiteVideoTour = React.memo(function SiteVideoTour({ onNavigate, playSignal, theme }) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [progress, setProgress] = useState(0);
  const [targetPoints, setTargetPoints] = useState({});

  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const activeBarRef = useRef(null);
  const targetRefs = useRef({});
  const rafRef = useRef(0);
  const startedAtRef = useRef(0);
  const pausedProgressRef = useRef(0);
  const lastUiEmitRef = useRef(0);

  const SCENE_DURATION = 3400;
  const TOTAL_SCENES = TOUR_SCENARIOS.length;

  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';
  const accentText = isCB ? '#005AB5' : isDark ? '#60A5FA' : '#0071E3';
  const warnColor = isCB ? '#C85000' : isDark ? '#FB7185' : '#D70015';
  const okColor = isCB ? '#005AB5' : isDark ? '#34D399' : '#1B873F';

  useEffect(() => {
    if (playSignal > 0) {
      pausedProgressRef.current = 0;
      setSceneIndex(0);
      setProgress(0);
      setIsPlaying(true);
    }
  }, [playSignal]);

  const measureTargets = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const sRect = stage.getBoundingClientRect();
    if (sRect.width === 0 || sRect.height === 0) return;
    const next = {};
    Object.keys(targetRefs.current).forEach((key) => {
      const el = targetRefs.current[key];
      if (!el || !stage.contains(el)) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;
      next[key] = {
        x: Math.round(r.left - sRect.left + r.width * 0.52),
        y: Math.round(r.top - sRect.top + r.height * 0.56)
      };
    });
    setTargetPoints(next);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0] && entries[0].isIntersecting));
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => measureTargets();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measureTargets]);

  useEffect(() => {
    if (!isPlaying || !isInView) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      return;
    }

    startedAtRef.current = performance.now() - pausedProgressRef.current * SCENE_DURATION;
    lastUiEmitRef.current = 0;

    const tick = (now) => {
      if (document.hidden) {
        rafRef.current = 0;
        return;
      }
      const elapsed = now - startedAtRef.current;
      if (elapsed >= SCENE_DURATION) {
        pausedProgressRef.current = 0;
        startedAtRef.current = now;
        if (activeBarRef.current) activeBarRef.current.style.transform = 'scaleX(0)';
        setProgress(0);
        setSceneIndex((prev) => (prev + 1) % TOTAL_SCENES);
      } else {
        const nextP = elapsed / SCENE_DURATION;
        pausedProgressRef.current = nextP;
        if (activeBarRef.current) {
          activeBarRef.current.style.transform = `scaleX(${nextP.toFixed(4)})`;
        }
        if (now - lastUiEmitRef.current >= 50) {
          lastUiEmitRef.current = now;
          setProgress(nextP);
        }
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (!document.hidden && !rafRef.current) {
        startedAtRef.current = performance.now() - pausedProgressRef.current * SCENE_DURATION;
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    };
  }, [isPlaying, isInView, sceneIndex, TOTAL_SCENES]);

  const selectScene = useCallback(
    (idx) => {
      const normalized = ((idx % TOTAL_SCENES) + TOTAL_SCENES) % TOTAL_SCENES;
      targetRefs.current = {};
      pausedProgressRef.current = 0;
      setProgress(0);
      setSceneIndex(normalized);
    },
    [TOTAL_SCENES]
  );

  const handleReplay = useCallback(() => {
    targetRefs.current = {};
    pausedProgressRef.current = 0;
    setProgress(0);
    setSceneIndex(0);
    setIsPlaying(true);
  }, []);

  const calcAgePicked = progress >= 0.1;
  const calcGrow = easeOutCubic((progress - 0.12) / 0.28);
  const calcShift = Math.round((2 + calcGrow * 4) * 2) / 2;
  const calcWeek = Math.round(10 + calcGrow * 14);
  const calcOverLimit = calcShift > 4;
  const calcProbChecked = progress >= 0.42;
  const calcVerdictReady = progress >= 0.5;

  const docOrgTyped = TOUR_DOC_DATA.org.slice(
    0,
    Math.round(clamp01((progress - 0.05) / 0.17) * TOUR_DOC_DATA.org.length)
  );
  const docChildTyped = TOUR_DOC_DATA.child.slice(
    0,
    Math.round(clamp01((progress - 0.23) / 0.17) * TOUR_DOC_DATA.child.length)
  );
  const docRoleTyped = TOUR_DOC_DATA.role.slice(
    0,
    Math.round(clamp01((progress - 0.41) / 0.17) * TOUR_DOC_DATA.role.length)
  );
  const docSignRatio = easeOutCubic((progress - 0.57) / 0.16);
  const docStampShown = progress >= 0.68;
  const docDownloaded = progress >= 0.78;

  const radarStep = progress < 0.3 ? 0 : progress < 0.6 ? 1 : 2;
  const cardIncome = Math.round(easeOutCubic(clamp01(progress / 0.52)) * 18500);
  const dropperAlert = progress >= 0.6;

  const trapMessageShown = progress >= 0.16;
  const trapIntercepted = progress >= 0.4;
  const trapReplyShown = progress >= 0.54;
  const trapCopied = progress >= 0.76;

  useEffect(() => {
    const id = requestAnimationFrame(measureTargets);
    const t = setTimeout(measureTargets, 120);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(t);
    };
  }, [sceneIndex, calcVerdictReady, docDownloaded, trapIntercepted, trapReplyShown, measureTargets]);

  const cursorState = useMemo(() => {
    let key = '';
    let clickId = '';

    if (sceneIndex === 0) {
      if (progress < 0.26) {
        key = 'calc-age-16';
        if (progress >= 0.08 && progress < 0.18) clickId = 'c0-age';
      } else if (progress < 0.56) {
        key = 'calc-prob';
        if (progress >= 0.4 && progress < 0.5) clickId = 'c0-prob';
      } else {
        key = 'calc-cta';
        if (progress >= 0.76 && progress < 0.88) clickId = 'c0-cta';
      }
    } else if (sceneIndex === 1) {
      if (progress < 0.24) {
        key = 'doc-org';
      } else if (progress < 0.42) {
        key = 'doc-child';
      } else if (progress < 0.62) {
        key = 'doc-role';
      } else {
        key = 'doc-dl';
        if (progress >= 0.76 && progress < 0.88) clickId = 'c1-dl';
      }
    } else if (sceneIndex === 2) {
      if (progress < 0.3) {
        key = 'radar-0';
        if (progress >= 0.06 && progress < 0.16) clickId = 'c2-0';
      } else if (progress < 0.6) {
        key = 'radar-1';
        if (progress >= 0.3 && progress < 0.4) clickId = 'c2-1';
      } else {
        key = 'radar-2';
        if (progress >= 0.6 && progress < 0.7) clickId = 'c2-2';
      }
    } else {
      if (progress < 0.58) {
        key = 'trap-shield';
        if (progress >= 0.38 && progress < 0.48) clickId = 'c3-shield';
      } else {
        key = 'trap-copy';
        if (progress >= 0.74 && progress < 0.86) clickId = 'c3-copy';
      }
    }

    const pt = targetPoints[key] || null;
    return { pt, key, clickId };
  }, [sceneIndex, progress, targetPoints]);

  const activeScenario = TOUR_SCENARIOS[sceneIndex];
  const currentMilestone = TOUR_RADAR_MILESTONES[radarStep];

  return (
    <section
      ref={containerRef}
      aria-label="Интерактивный обзор инструментов сайта"
      className={`relative overflow-hidden rounded-[26px] border transition-colors ${
        isDark
          ? 'bg-[#0B1222] border-white/12 shadow-[0_18px_46px_-18px_rgba(0,0,0,0.65)]'
          : 'bg-white border-black/[0.08] shadow-[0_14px_38px_-18px_rgba(15,23,42,0.14)]'
      }`}
    >
      <div
        className={`relative px-4 sm:px-6 py-3 border-b flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-[#080E1B] border-white/10' : 'bg-[#F8F9FB] border-black/[0.07]'
        }`}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto pp-no-scrollbar max-w-full">
          {TOUR_SCENARIOS.map((sc, idx) => {
            const active = idx === sceneIndex;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => selectScene(idx)}
                className={`relative overflow-hidden px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? isDark
                      ? 'bg-white/12 text-white font-semibold shadow-sm'
                      : 'bg-white text-[#1D1D1F] font-semibold shadow-sm border border-black/[0.06]'
                    : isDark
                    ? 'text-slate-400 hover:text-white hover:bg-white/[0.05]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.04]'
                }`}
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  <span
                    className="text-[11px] font-mono font-bold"
                    style={active ? { color: accentText } : undefined}
                  >
                    0{idx + 1}
                  </span>
                  <span>{sc.tabLabel}</span>
                </span>
                {active && (
                  <span
                    ref={activeBarRef}
                    className="absolute left-0 right-0 bottom-0 h-[2.5px] origin-left will-change-transform"
                    style={{
                      backgroundColor: primaryAccent,
                      transform: `scaleX(${progress.toFixed(3)})`
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => selectScene(sceneIndex - 1)}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.06] border-white/12 text-slate-200 hover:bg-white/12'
                : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.05]'
            }`}
            aria-label="Предыдущая сцена"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            style={isPlaying ? { backgroundColor: primaryAccent, borderColor: primaryAccent } : undefined}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
              isPlaying
                ? 'text-white shadow-sm'
                : isDark
                ? 'bg-white/[0.06] border-white/12 text-white hover:bg-white/12'
                : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.05]'
            }`}
            aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={() => selectScene(sceneIndex + 1)}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.06] border-white/12 text-slate-200 hover:bg-white/12'
                : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.05]'
            }`}
            aria-label="Следующая сцена"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReplay}
            className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
              isDark
                ? 'bg-white/[0.06] border-white/12 text-slate-200 hover:bg-white/12'
                : 'bg-white border-black/[0.08] text-[#1D1D1F] hover:bg-black/[0.05]'
            }`}
            aria-label="Повторить с начала"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className={`relative p-5 sm:p-8 lg:p-9 min-h-[360px] sm:min-h-[390px] flex flex-col justify-center overflow-hidden ${
          isDark ? 'bg-[#0C1425]' : 'bg-[#F4F6FA]'
        }`}
      >
        {sceneIndex === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch w-full pp-scene-enter">
            <div
              className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-4 ${
                isDark ? 'bg-[#10192D] border-white/10' : 'bg-white border-black/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6E6E73]">Параметры вакансии</span>
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: isDark ? 'rgba(96,165,250,0.16)' : 'rgba(0,113,227,0.09)',
                    color: accentText
                  }}
                >
                  Учебное время
                </span>
              </div>

              <div>
                <div className="text-xs text-[#6E6E73] mb-1.5">Возраст подростка</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[14, 15, 16, 17].map((yr) => {
                    const selected = calcAgePicked ? yr === 16 : yr === 14;
                    const pressed = yr === 16 && cursorState.clickId === 'c0-age';
                    return (
                      <div
                        key={yr}
                        ref={(el) => {
                          if (yr === 16 && el) targetRefs.current['calc-age-16'] = el;
                        }}
                        style={selected ? { backgroundColor: primaryAccent } : undefined}
                        className={`text-center py-1.5 rounded-xl text-xs font-bold border transition-all duration-200 ${
                          pressed ? 'scale-95' : selected ? 'scale-[1.03]' : ''
                        } ${
                          selected
                            ? 'text-white border-transparent shadow-sm'
                            : isDark
                            ? 'bg-white/[0.04] border-white/10 text-slate-300'
                            : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F]'
                        }`}
                      >
                        {yr} лет
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6E6E73]">Смена в день (лимит 4 ч)</span>
                    <span
                      className="font-bold tabular-nums transition-colors"
                      style={{ color: calcOverLimit ? warnColor : okColor }}
                    >
                      {calcShift.toFixed(1).replace('.0', '')} ч / 4 ч
                    </span>
                  </div>
                  <div
                    className={`relative h-3 rounded-full overflow-hidden ${
                      isDark ? 'bg-white/10' : 'bg-[#ECEEF2]'
                    }`}
                  >
                    <div
                      className="h-full rounded-full transition-colors duration-200"
                      style={{
                        width: `${Math.min(100, (calcShift / 7) * 100)}%`,
                        backgroundColor: calcOverLimit ? warnColor : primaryAccent
                      }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-[2px] bg-[#1D1D1F]/50"
                      style={{ left: `${(4 / 7) * 100}%` }}
                      title="Предел по ст. 94 ТК РФ"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#6E6E73]">В неделю (лимит 17,5 ч)</span>
                    <span
                      className="font-bold tabular-nums transition-colors"
                      style={{ color: calcWeek > 17.5 ? warnColor : okColor }}
                    >
                      {calcWeek} ч / 17,5 ч
                    </span>
                  </div>
                  <div
                    className={`relative h-3 rounded-full overflow-hidden ${
                      isDark ? 'bg-white/10' : 'bg-[#ECEEF2]'
                    }`}
                  >
                    <div
                      className="h-full rounded-full transition-colors duration-200"
                      style={{
                        width: `${Math.min(100, (calcWeek / 28) * 100)}%`,
                        backgroundColor: calcWeek > 17.5 ? warnColor : primaryAccent
                      }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-[2px] bg-[#1D1D1F]/50"
                      style={{ left: `${(17.5 / 28) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <div
                ref={(el) => {
                  if (el) targetRefs.current['calc-prob'] = el;
                }}
                className={`rounded-xl px-3.5 py-2.5 border flex items-center justify-between gap-2 text-xs transition-all duration-200 ${
                  cursorState.clickId === 'c0-prob' ? 'scale-95' : ''
                } ${
                  calcProbChecked
                    ? isDark
                      ? 'bg-rose-500/15 border-rose-400/35 text-rose-200'
                      : 'bg-[#FFF5F5] border-[#FF3B30]/30 text-[#1D1D1F]'
                    : isDark
                    ? 'bg-white/[0.04] border-white/10 text-slate-300'
                    : 'bg-[#F5F5F7] border-black/[0.06] text-[#1D1D1F]'
                }`}
              >
                <span className="font-medium">Назначен испытательный срок 2 недели</span>
                <span
                  className="w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    backgroundColor: calcProbChecked
                      ? warnColor
                      : isDark
                      ? 'rgba(255,255,255,0.12)'
                      : 'rgba(0,0,0,0.09)'
                  }}
                >
                  {calcProbChecked && <Check className="w-3.5 h-3.5 text-white" />}
                </span>
              </div>
            </div>

            <div
              className={`lg:col-span-7 rounded-2xl p-5 sm:p-6 border flex flex-col justify-between transition-all duration-300 ${
                calcVerdictReady
                  ? isDark
                    ? 'bg-rose-500/10 border-rose-400/30 pp-shake-alert'
                    : 'bg-[#FFF5F5] border-[#FF3B30]/25 pp-shake-alert'
                  : isDark
                  ? 'bg-[#10192D] border-white/10'
                  : 'bg-white border-black/[0.07]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    {calcVerdictReady ? (
                      <AlertTriangle className="w-5 h-5 shrink-0" style={{ color: warnColor }} />
                    ) : (
                      <Calculator className="w-5 h-5 shrink-0" style={{ color: accentText }} />
                    )}
                    <span
                      className="font-bold text-base sm:text-lg"
                      style={{ color: calcVerdictReady ? warnColor : undefined }}
                    >
                      {calcVerdictReady
                        ? 'Найдено нарушений ТК РФ: 3'
                        : 'Проверяем нормы рабочего времени...'}
                    </span>
                  </div>
                  <span className="text-xs font-mono opacity-65">гл. 42 ТК РФ</span>
                </div>

                {calcVerdictReady ? (
                  <div className="space-y-2.5">
                    {TOUR_CALC_VIOLATIONS.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        style={{ animationDelay: `${rIdx * 90}ms` }}
                        className={`pp-pop-bounce rounded-xl px-3.5 py-2.5 border flex items-start gap-2.5 text-xs sm:text-sm ${
                          isDark
                            ? 'bg-[#0F172A]/85 border-white/10'
                            : 'bg-white/95 border-black/[0.06]'
                        }`}
                      >
                        <span
                          className="text-[11px] font-bold px-2 py-0.5 rounded-md shrink-0 mt-0.5 text-white"
                          style={{ backgroundColor: warnColor }}
                        >
                          {row.law}
                        </span>
                        <span className="leading-snug">{row.text}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {[1, 2, 3].map((k) => (
                      <div
                        key={k}
                        className={`h-11 rounded-xl animate-pulse ${
                          isDark ? 'bg-white/[0.05]' : 'bg-[#F1F3F7]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-black/[0.07] flex items-center justify-between gap-3">
                <span className="text-xs text-[#6E6E73]">
                  Точный расчёт для 14, 15, 16 и 17 лет
                </span>
                <button
                  type="button"
                  ref={(el) => {
                    if (el) targetRefs.current['calc-cta'] = el;
                  }}
                  onClick={() => onNavigate('calculator')}
                  style={{ backgroundColor: primaryAccent }}
                  className={`pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full cursor-pointer ${
                    cursorState.clickId === 'c0-cta' ? 'scale-95' : ''
                  }`}
                >
                  <span>Проверить свою вакансию</span>
                  <ArrowRight className="w-3.5 h-3.5 pp-arrow" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* СЦЕНА 2: КОНСТРУКТОР ДОКУМЕНТОВ */}
        {sceneIndex === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch w-full pp-scene-enter">
            <div
              className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-3.5 ${
                isDark ? 'bg-[#10192D] border-white/10' : 'bg-white border-black/[0.07]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#6E6E73]">Заполнение бланка</span>
                <span className="text-[11px] font-semibold" style={{ color: accentText }}>
                  Ч. 3 ст. 63 ТК РФ
                </span>
              </div>

              {[
                {
                  key: 'doc-org',
                  label: 'Организация / ИП',
                  val: docOrgTyped,
                  typing: progress >= 0.05 && progress < 0.23
                },
                {
                  key: 'doc-child',
                  label: 'Данные подростка',
                  val: docChildTyped,
                  typing: progress >= 0.23 && progress < 0.41
                },
                {
                  key: 'doc-role',
                  label: 'Должность и график',
                  val: docRoleTyped,
                  typing: progress >= 0.41 && progress < 0.58
                }
              ].map((field) => (
                <div key={field.key}>
                  <div className="text-[11px] text-[#6E6E73] mb-1">{field.label}</div>
                  <div
                    ref={(el) => {
                      if (el) targetRefs.current[field.key] = el;
                    }}
                    style={field.typing ? { borderColor: primaryAccent } : undefined}
                    className={`rounded-xl px-3.5 py-2.5 border text-xs sm:text-sm font-medium min-h-[38px] flex items-center transition-colors ${
                      isDark
                        ? 'bg-white/[0.04] border-white/10 text-white'
                        : 'bg-[#F5F5F7] border-black/[0.07] text-[#1D1D1F]'
                    }`}
                  >
                    <span className="truncate">{field.val || '...'}</span>
                    {field.typing && (
                      <span
                        className="pp-caret inline-block w-[2px] h-4 ml-0.5 shrink-0"
                        style={{ backgroundColor: primaryAccent }}
                      />
                    )}
                  </div>
                </div>
              ))}

              <div className="pt-1 flex items-center gap-2 text-[11px] text-[#6E6E73]">
                <Lock className="w-3.5 h-3.5 shrink-0" style={{ color: accentText }} />
                <span>Обрабатывается локально в браузере</span>
              </div>
            </div>

            <div
              className={`lg:col-span-7 relative rounded-2xl p-5 sm:p-6 border shadow-md flex flex-col justify-between ${
                isDark ? 'bg-[#10192D] border-white/12' : 'bg-white border-black/[0.08]'
              }`}
            >
              {docStampShown && (
                <div
                  style={{ borderColor: okColor, color: okColor }}
                  className="pp-stamp-drop absolute top-4 right-4 px-3 py-1 rounded-lg border-2 text-[10px] sm:text-[11px] font-extrabold tracking-wider uppercase select-none pointer-events-none"
                >
                  ПО СТ. 63 ТК РФ ✓
                </div>
              )}

              <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
                <div className="text-right text-[11px] text-[#6E6E73] pr-28 sm:pr-36">
                  Руководителю{' '}
                  <strong className={isDark ? 'text-white' : 'text-[#1D1D1F]'}>
                    {docOrgTyped || '[Организация]'}
                  </strong>
                </div>

                <div className="font-bold text-center text-sm sm:text-base tracking-tight">
                  ПИСЬМЕННОЕ СОГЛАСИЕ РОДИТЕЛЯ
                </div>

                <p className={isDark ? 'text-slate-300' : 'text-[#1D1D1F]/85'}>
                  Я даю согласие на заключение трудового договора с несовершеннолетним{' '}
                  <span
                    className="px-1.5 py-0.5 rounded font-semibold transition-colors"
                    style={{
                      backgroundColor: docChildTyped
                        ? isDark
                          ? 'rgba(96,165,250,0.18)'
                          : 'rgba(0,113,227,0.1)'
                        : 'transparent',
                      color: docChildTyped ? accentText : undefined
                    }}
                  >
                    {docChildTyped || '[ФИО ребёнка]'}
                  </span>{' '}
                  на лёгкий труд в должности{' '}
                  <span
                    className="px-1.5 py-0.5 rounded font-semibold transition-colors"
                    style={{
                      backgroundColor: docRoleTyped
                        ? isDark
                          ? 'rgba(96,165,250,0.18)'
                          : 'rgba(0,113,227,0.1)'
                        : 'transparent',
                      color: docRoleTyped ? accentText : undefined
                    }}
                  >
                    «{docRoleTyped || '...'}»
                  </span>{' '}
                  в свободное от учёбы время.
                </p>

                <div className="pt-2 flex items-end justify-between gap-4">
                  <div className="text-[11px] text-[#6E6E73]">
                    Подпись законного представителя:
                  </div>
                  <svg viewBox="0 0 150 32" className="w-32 h-8 overflow-visible">
                    <path
                      d="M4 24 C 20 4, 34 28, 52 12 C 68 2, 78 26, 98 14 C 114 5, 128 22, 146 14"
                      fill="none"
                      stroke={accentText}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeDasharray="210"
                      strokeDashoffset={Math.round(210 * (1 - docSignRatio))}
                    />
                  </svg>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-black/[0.07] flex items-center justify-between gap-3">
                <span className="text-xs text-[#6E6E73]">Готово к печати или выгрузке</span>
                <button
                  type="button"
                  ref={(el) => {
                    if (el) targetRefs.current['doc-dl'] = el;
                  }}
                  onClick={() => onNavigate('documents')}
                  style={{ backgroundColor: docDownloaded ? okColor : primaryAccent }}
                  className={`pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full cursor-pointer transition-all ${
                    cursorState.clickId === 'c1-dl' ? 'scale-95' : ''
                  }`}
                >
                  {docDownloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Файл (.txt) сохранён</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Скачать (.txt)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* СЦЕНА 3: ШКАЛА ПРАВ 14 / 16 / 18 И МОЛОДЁЖНАЯ КАРТА */}
        {sceneIndex === 2 && (
          <div className="w-full space-y-5 pp-scene-enter">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 sm:gap-3">
                {TOUR_RADAR_MILESTONES.map((item, idx) => {
                  const active = idx === radarStep;
                  const passed = idx <= radarStep;
                  const pressed = cursorState.clickId === `c2-${idx}`;
                  return (
                    <React.Fragment key={item.age}>
                      <div
                        ref={(el) => {
                          if (el) targetRefs.current[`radar-${idx}`] = el;
                        }}
                        style={
                          active
                            ? { backgroundColor: primaryAccent }
                            : passed
                            ? { borderColor: primaryAccent, color: accentText }
                            : undefined
                        }
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold border transition-all duration-200 ${
                          pressed ? 'scale-90' : active ? 'scale-105' : ''
                        } ${
                          active
                            ? 'text-white border-transparent shadow-sm'
                            : isDark
                            ? 'bg-white/[0.05] border-white/12 text-slate-300'
                            : 'bg-white border-black/[0.08] text-[#6E6E73]'
                        }`}
                      >
                        {item.age} лет
                      </div>
                      {idx < 2 && (
                        <div
                          className={`w-10 sm:w-16 h-1.5 rounded-full overflow-hidden ${
                            isDark ? 'bg-white/10' : 'bg-black/[0.08]'
                          }`}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: idx < radarStep ? '100%' : '0%',
                              backgroundColor: primaryAccent
                            }}
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <span className="text-xs font-semibold" style={{ color: accentText }}>
                {currentMilestone.law}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
              <div
                key={radarStep}
                className={`lg:col-span-7 rounded-2xl p-5 sm:p-6 border shadow-sm flex flex-col justify-between pp-pop-bounce ${
                  isDark ? 'bg-[#10192D] border-white/10' : 'bg-white border-black/[0.07]'
                }`}
              >
                <div className="space-y-3">
                  <h3 className="text-base sm:text-xl font-bold tracking-tight">
                    {currentMilestone.title}
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm">
                    {currentMilestone.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: okColor }}
                        />
                        <span className="leading-relaxed opacity-90">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`mt-5 rounded-xl px-4 py-3 border flex items-center justify-between gap-3 transition-all duration-300 ${
                    dropperAlert
                      ? isDark
                        ? 'bg-rose-500/15 border-rose-400/35 pp-shake-alert'
                        : 'bg-[#FFF5F5] border-[#FF3B30]/30 pp-shake-alert'
                      : isDark
                      ? 'bg-emerald-500/10 border-emerald-400/25'
                      : 'bg-[#F2FBF5] border-[#34C759]/25'
                  }`}
                >
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium">
                    {dropperAlert ? (
                      <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: warnColor }} />
                    ) : (
                      <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: okColor }} />
                    )}
                    <span>
                      {dropperAlert
                        ? 'Передача карты третьим лицам (дропперство) — ст. 159, 187 УК РФ'
                        : 'Самостоятельный вклад и распоряжение заработком — п. 2 ст. 26 ГК РФ'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center">
                <div
                  style={{
                    background: dropperAlert
                      ? isCB
                        ? 'linear-gradient(135deg, #9A3412 0%, #C2410C 100%)'
                        : 'linear-gradient(135deg, #991B1B 0%, #DC2626 100%)'
                      : isCB
                      ? 'linear-gradient(135deg, #003E80 0%, #005AB5 100%)'
                      : 'linear-gradient(135deg, #0F172A 0%, #005BB5 65%, #0284C7 100%)'
                  }}
                  className="pp-card-float relative w-full aspect-[1.65/1] rounded-2xl p-5 sm:p-6 text-white border border-white/15 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-500"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-white/90" />
                      <span className="text-xs font-bold tracking-wider uppercase text-white/90">
                        МОЛОДЁЖНАЯ 14+
                      </span>
                    </div>
                    <span className="text-[11px] font-bold bg-white/15 px-2.5 py-0.5 rounded-full">
                      {dropperAlert ? 'ЗАЩИТА ОТ ДРОППЕРСТВА' : 'СТ. 26 ГК РФ'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between my-1">
                    <div className="w-10 h-7 rounded-md bg-amber-200/85 border border-amber-100/80 shadow-inner" />
                    <svg viewBox="0 0 28 28" className="w-6 h-6 text-white/75" fill="none">
                      <path
                        d="M9 19a7 7 0 0 0 0-10M14 22a11 11 0 0 0 0-16M19 25a15 15 0 0 0 0-22"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-white/70">
                        Собственный заработок
                      </div>
                      <div className="text-xl sm:text-2xl font-extrabold tabular-nums">
                        +{cardIncome.toLocaleString('ru-RU')} ₽
                      </div>
                    </div>
                    {dropperAlert && (
                      <div className="pp-pop-bounce w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* СЦЕНА 4: ЛОВУШКИ РАБОТОДАТЕЛЕЙ */}
        {sceneIndex === 3 && (
          <div className="w-full space-y-5 pp-scene-enter">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center">
              <div
                className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-3 transition-all duration-300 ${
                  trapIntercepted
                    ? isDark
                      ? 'bg-rose-500/10 border-rose-400/35'
                      : 'bg-[#FFF5F5] border-[#FF3B30]/30'
                    : isDark
                    ? 'bg-[#10192D] border-white/10'
                    : 'bg-white border-black/[0.07]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#6E6E73]">Уловка менеджера</span>
                  <span
                    className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white transition-all"
                    style={{ backgroundColor: trapIntercepted ? warnColor : '#64748B' }}
                  >
                    {trapIntercepted ? 'НЕЗАКОННО' : 'Входящее'}
                  </span>
                </div>

                {!trapMessageShown ? (
                  <div className="py-3 flex items-center gap-1.5">
                    <span className="pp-typing-dot w-2 h-2 rounded-full bg-[#6E6E73]" />
                    <span className="pp-typing-dot pp-typing-dot-2 w-2 h-2 rounded-full bg-[#6E6E73]" />
                    <span className="pp-typing-dot pp-typing-dot-3 w-2 h-2 rounded-full bg-[#6E6E73]" />
                  </div>
                ) : (
                  <p
                    className={`pp-pop-bounce text-sm sm:text-base font-semibold leading-snug transition-all ${
                      trapIntercepted ? 'line-through opacity-60' : ''
                    }`}
                  >
                    «Первые 5 смен — бесплатная стажировка, потом посмотрим».
                  </p>
                )}

                {trapIntercepted && (
                  <div
                    className="pp-pop-bounce inline-flex items-center gap-1.5 text-xs font-bold"
                    style={{ color: warnColor }}
                  >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Нарушение ст. 16 и ч. 2 ст. 67 ТК РФ</span>
                  </div>
                )}
              </div>

              {/* Центральный щит перехвата */}
              <div className="lg:col-span-2 flex lg:flex-col items-center justify-center gap-3 py-1">
                <div
                  ref={(el) => {
                    if (el) targetRefs.current['trap-shield'] = el;
                  }}
                  style={{ backgroundColor: primaryAccent }}
                  className={`relative w-14 h-14 rounded-2xl text-white flex items-center justify-center shadow-lg transition-transform duration-200 ${
                    cursorState.clickId === 'c3-shield'
                      ? 'scale-90'
                      : trapIntercepted
                      ? 'scale-110'
                      : ''
                  }`}
                >
                  {trapIntercepted && (
                    <span
                      className="pp-shield-wave absolute inset-0 rounded-2xl border-2"
                      style={{ borderColor: primaryAccent }}
                    />
                  )}
                  <ShieldCheck className="w-7 h-7 relative z-10" />
                </div>

                <svg viewBox="0 0 80 14" className="w-16 h-3.5 hidden lg:block">
                  <line
                    x1="4"
                    y1="7"
                    x2="76"
                    y2="7"
                    stroke={trapIntercepted ? primaryAccent : '#94A3B8'}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className={trapIntercepted ? 'pp-dash-beam' : ''}
                  />
                </svg>

                <span
                  className="text-[11px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap"
                  style={{
                    backgroundColor: isDark ? 'rgba(96,165,250,0.18)' : 'rgba(0,113,227,0.1)',
                    color: accentText
                  }}
                >
                  Ст. 16, 67 ТК РФ
                </span>
              </div>

              {/* Готовый вежливый ответ */}
              <div
                className={`lg:col-span-5 rounded-2xl p-5 border shadow-sm space-y-3.5 transition-all duration-300 ${
                  trapReplyShown
                    ? isDark
                      ? 'bg-emerald-500/10 border-emerald-400/30'
                      : 'bg-[#F2FBF5] border-[#34C759]/30'
                    : isDark
                    ? 'bg-[#10192D] border-white/10 opacity-60'
                    : 'bg-white border-black/[0.07] opacity-60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold" style={{ color: okColor }}>
                    Готовый ответ по закону
                  </span>
                  <CheckCircle2 className="w-4 h-4" style={{ color: okColor }} />
                </div>

                {trapReplyShown ? (
                  <p className="pp-pop-bounce text-xs sm:text-sm leading-relaxed font-medium">
                    «Согласно ст. 16 и ч. 2 ст. 67 ТК РФ фактический допуск к работе означает
                    заключение договора. Прошу оформить его с 1-го дня и оплатить все часы».
                  </p>
                ) : (
                  <div className="space-y-2">
                    <div
                      className={`h-3.5 rounded w-5/6 animate-pulse ${
                        isDark ? 'bg-white/10' : 'bg-black/[0.06]'
                      }`}
                    />
                    <div
                      className={`h-3.5 rounded w-3/4 animate-pulse ${
                        isDark ? 'bg-white/10' : 'bg-black/[0.06]'
                      }`}
                    />
                  </div>
                )}

                <button
                  type="button"
                  ref={(el) => {
                    if (el) targetRefs.current['trap-copy'] = el;
                  }}
                  onClick={() => onNavigate('traps')}
                  style={{ backgroundColor: trapCopied ? okColor : primaryAccent }}
                  className={`pp-btn inline-flex items-center gap-1.5 text-white text-xs font-semibold px-4 py-2 rounded-full cursor-pointer transition-all ${
                    cursorState.clickId === 'c3-copy' ? 'scale-95' : ''
                  }`}
                >
                  {trapCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Ответ скопирован</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Скопировать ответ</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Точный анимированный курсор с волной клика */}
        {cursorState.pt && (
          <div
            aria-hidden="true"
            className="hidden sm:block pointer-events-none absolute left-0 top-0 z-30 will-change-transform"
            style={{
              transform: `translate3d(${cursorState.pt.x}px, ${cursorState.pt.y}px, 0)`,
              transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {cursorState.clickId && (
              <span
                key={cursorState.clickId}
                className="pp-click-ring absolute left-0 top-0 w-9 h-9 rounded-full border-2"
                style={{ borderColor: primaryAccent }}
              />
            )}
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6 drop-shadow-[0_4px_8px_rgba(0,0,0,0.28)] transition-transform duration-150"
              style={{
                transform: cursorState.clickId
                  ? 'translate(-3px, -2px) scale(0.84) rotate(-6deg)'
                  : 'translate(-3px, -2px) scale(1)'
              }}
            >
              <path
                d="M4 2.5L20 11.2L12.6 13.4L9.2 20.5L4 2.5Z"
                fill={primaryAccent}
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>

      <div
        className={`px-4 sm:px-6 py-3 border-t flex flex-wrap items-center justify-between gap-3 ${
          isDark ? 'bg-[#080E1B] border-white/10' : 'bg-[#F8F9FB] border-black/[0.07]'
        }`}
      >
        <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
          <span className="font-mono font-semibold" style={{ color: accentText }}>
            0{sceneIndex + 1} / 0{TOTAL_SCENES}
          </span>
          <span>•</span>
          <span className="font-medium">{activeScenario.tabLabel}</span>
        </div>

        <button
          type="button"
          onClick={() => onNavigate(activeScenario.targetTab)}
          style={{ backgroundColor: primaryAccent }}
          className="pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full cursor-pointer shadow-sm"
        >
          <span>{activeScenario.cta}</span>
          <ArrowRight className="w-3.5 h-3.5 pp-arrow" />
        </button>
      </div>
    </section>
  );
});

const PEEP_BASE =
  'https://wbarljqnwyapytycfglm.supabase.co/storage/v1/object/public/canvas_assets/c5b084d7-d978-4942-8775-19c92226e9c1/';
const PEEP_URLS = [
  '381d6479-f5b5-49ca-82f3-474c87c62996',
  '9df39fca-20db-4273-bf7e-488d04a13321',
  '3c8ee64a-67b3-4a2c-84d5-c665c725e7c5',
  '3ccafa92-f479-4885-a6fb-0af92993b7f6',
  '735686b6-9bd5-4ab1-9fe6-59c50b5e2eb0',
  '3f775475-8920-4f55-b7c1-16bf192a0b1f',
  'b56ceaf5-7fb3-40a2-bb1a-d41c547c71ca',
  '4bd0452d-b321-4488-b57a-0c52dc73ceb1',
  '5d3553c5-a46f-4238-bcb5-02ff60b0f907',
  '6669baf9-e6d8-476b-abd4-e3d52517aee8',
  '2a2fffcb-9e4e-4610-a2ec-c2c334e29001',
  '742a5c0b-c77f-4ab3-96eb-dbca387f5ff8'
].map((id) => `${PEEP_BASE}${id}.svg`);

const TRAP_SIGNALS = [
  {
    tag: 'Стажировка',
    tc: 'warn',
    signal: '«Первые 5 смен — бесплатно»',
    lab: 'Ст. 16, 67 ТК РФ',
    line: 'Допуск к работе = договор с 1-го часа',
    rtag: 'По закону',
    rc: 'ok',
    reply: 'Оплатили все 5 смен полностью'
  },
  {
    tag: 'Испытание',
    tc: 'danger',
    signal: '«Испытательный срок 2 недели»',
    lab: 'Ч. 4 ст. 70 ТК РФ',
    line: 'Испытание до 18 лет прямо запрещено',
    rtag: 'Защищено',
    rc: 'ok',
    reply: 'Пункт об испытании исключили'
  },
  {
    tag: 'Штрафы',
    tc: 'danger',
    signal: '«Штраф 1000 ₽ за опоздание»',
    lab: 'Ст. 192, 244 ТК РФ',
    line: 'Денежные штрафы в ТК РФ незаконны',
    rtag: 'Отменено',
    rc: 'ok',
    reply: 'Зарплату выплатили без вычетов'
  },
  {
    tag: 'Без договора',
    tc: 'warn',
    signal: '«Оформим потом, платим наличкой»',
    lab: 'Ст. 67 ТК РФ',
    line: 'Письменный договор обязателен за 3 дня',
    rtag: 'Оформлено',
    rc: 'ok',
    reply: 'Подписали договор в 2 экземплярах'
  },
  {
    tag: 'Ночная смена',
    tc: 'danger',
    signal: '«Выйдешь в смену до 01:00 ночи»',
    lab: 'Ст. 96, 268 ТК РФ',
    line: 'Работа с 22:00 до 06:00 запрещена',
    rtag: 'Исправлено',
    rc: 'ok',
    reply: 'Перевели на дневной график'
  }
];

const EmployerTrapsCrowdHero = React.memo(function EmployerTrapsCrowdHero({ onOpenClaim }) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const crowdRef = useRef(null);
  const beaconRef = useRef(null);
  const cboxRef = useRef(null);
  const clabRef = useRef(null);
  const ctxtRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const fx = canvasRef.current;
    const crowd = crowdRef.current;
    const btile = beaconRef.current;
    const cbox = cboxRef.current;
    const clab = clabRef.current;
    const ctxt = ctxtRef.current;
    if (!root || !fx || !crowd || !btile) return;

    const ctx = fx.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = root.clientWidth || 960;
    let H = root.clientHeight || 600;
    let beaconX = W / 2;
    let beaconY = 260;
    let crowdTop = 310;
    let crowdH = 290;

    const measure = () => {
      const rRect = root.getBoundingClientRect();
      W = Math.max(240, rRect.width || 960);
      H = Math.max(360, rRect.height || 600);
      fx.width = Math.floor(W * dpr);
      fx.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bRect = btile.getBoundingClientRect();
      beaconX = bRect.left - rRect.left + bRect.width / 2;
      beaconY = bRect.top - rRect.top + bRect.height / 2;

      const cRect = crowd.getBoundingClientRect();
      crowdTop = cRect.top - rRect.top;
      crowdH = cRect.height || 290;
    };

    measure();
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measure);
      ro.observe(root);
    } else {
      window.addEventListener('resize', measure);
    }

    let seed = 42;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    const COL = '#0071E3';
    const al = (o) => `rgba(0, 113, 227, ${o})`;

    crowd.innerHTML = '';
    const P = [];
    const fadeFilter = (p) =>
      `blur(${Math.max(0, (70 - p.t) * 0.035).toFixed(2)}px) contrast(${(
        0.48 +
        0.35 * p.depth
      ).toFixed(2)}) brightness(${(1 / (0.76 + 0.16 * p.depth)).toFixed(2)})`;

    const place = (p, anywhere) => {
      p.t = 34 + rnd() * 48;
      p.depth = (p.t - 34) / 48;
      p.w = 108 + (p.t - 34) * 1.65;
      p.h = p.w * 1.32;
      p.dir = rnd() < 0.5 ? 1 : -1;
      p.speed = 6.5 + rnd() * 5.5;
      p.x = anywhere ? 8 + rnd() * 84 : p.dir > 0 ? -8 : 108;
      p.v = 1;
      p.state = 'walk';
      p.reached = false;
      p.ph = rnd() * Math.PI * 2;
      p.f = 1.6 + p.speed * 0.14;
      p.bob = 0;
      p.px = (p.x / 100) * W;
      p.el.className = 'pw';
      p.el.style.cssText = `top:${p.t.toFixed(1)}%;width:${p.w.toFixed(0)}px;height:${p.h.toFixed(
        0
      )}px;z-index:${Math.round(p.t)}`;
      p.img.src = PEEP_URLS[Math.floor(rnd() * PEEP_URLS.length)];
      p.img.style.filter = fadeFilter(p);
      p.img.style.transform = `scaleX(${p.dir})`;
    };

    const peepCount = W < 640 ? 12 : 20;
    for (let i = 0; i < peepCount; i++) {
      const el = document.createElement('div');
      el.innerHTML =
        '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok-badge"><svg width="13" height="13" viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i></div></div>';
      crowd.appendChild(el);
      const p = {
        el,
        pe: el.firstChild,
        hp: el.firstChild.firstChild,
        img: el.querySelector('img')
      };
      place(p, true);
      P.push(p);
    }

    const headPos = (p) => [p.px, crowdTop + (crowdH * p.t) / 100 - p.h * 0.18 + p.bob];

    const slots = [0, 1].map(() => {
      const tip = document.createElement('div');
      tip.className = 'tip-wrap';
      tip.innerHTML = '<div class="tbox"></div>';
      root.appendChild(tip);
      return { tip, box: tip.querySelector('.tbox'), p: null };
    });

    let comp = null;
    let side = 1;
    let di = 0;
    let nextAt = 0.5;
    let alive = true;
    let isVisible = true;

    const pulseBeacon = () => {
      btile.classList.add('pulse');
      setTimeout(() => {
        if (alive) btile.classList.remove('pulse');
      }, 360);
    };

    const pickPerson = () => {
      const activeXs = slots.filter((s) => s.p).map((s) => s.p.px);
      const cx = W / 2;
      const ok = (p) => {
        if (p.state !== 'walk' || p.reached || p.t < 46) return false;
        return (
          p.px > W * 0.16 &&
          p.px < W * 0.84 &&
          Math.abs(p.px - cx) > 90 &&
          activeXs.every((ax) => Math.abs(ax - p.px) > 260)
        );
      };
      let candidates = P.filter(ok);
      const pref = candidates.filter((p) => (p.px - cx) * side > 0);
      if (pref.length) candidates = pref;
      if (!candidates.length) return null;
      side = -side;
      return candidates[Math.floor(rnd() * candidates.length)];
    };

    const startSlot = (now) => {
      const s = slots.find((sl) => !sl.p);
      if (!s) {
        nextAt = now + 0.3;
        return;
      }
      const p = pickPerson();
      if (!p) {
        nextAt = now + 0.35;
        return;
      }
      s.p = p;
      s.d = TRAP_SIGNALS[di++ % TRAP_SIGNALS.length];
      s.t0 = now;
      s.st = 0;
      nextAt = now + 2.8;
      p.state = 'locked';
      p.el.style.zIndex = '180';
      p.img.style.filter = 'none';
    };

    const drawReach = (s, a, now, hx, hy) => {
      const p = s.p;
      const P0 = [beaconX, beaconY];
      const P1 = [(P0[0] + hx) / 2, Math.min(beaconY, hy) - (24 + Math.abs(hx - P0[0]) * 0.06)];
      const B = (u) => {
        const v = 1 - u;
        return [
          v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx,
          v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy
        ];
      };
      const seg = (u0, u1, n) => {
        ctx.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = B(u0 + ((u1 - u0) * i) / n);
          if (i) ctx.lineTo(q[0], q[1]);
          else ctx.moveTo(q[0], q[1]);
        }
        ctx.stroke();
      };

      ctx.strokeStyle = COL;
      ctx.lineCap = 'round';

      if (a < 3.4) {
        const R = p.w * 0.25;
        const k = Math.min(1, a / 0.45);
        const e = 1 - Math.pow(1 - k, 3);
        ctx.save();
        ctx.translate(hx, hy);
        ctx.rotate(now * 1.1);
        ctx.globalAlpha = 0.85 * k;
        ctx.lineWidth = 2;
        ctx.setLineDash([R * 0.48, R * 0.28]);
        ctx.beginPath();
        ctx.arc(0, 0, R * (2.0 - 1.0 * e), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (a < 5.6) {
        ctx.save();
        ctx.lineWidth = 1.4;
        if (a < 3.4) {
          ctx.globalAlpha = 0.48;
          ctx.setLineDash([4, 6]);
          ctx.lineDashOffset = -now * 26;
          seg(0, Math.min(1, a / 0.55), 24);
        } else {
          ctx.globalAlpha = 0.32 * Math.min(1, (5.6 - a) / 0.4);
          seg(0, 1, 24);
        }
        ctx.restore();
      }

      if (a >= 2.55 && a < 3.4) {
        const u = ease((a - 2.55) / 0.85);
        ctx.save();
        if (W >= 640) {
          ctx.shadowColor = al(0.75);
          ctx.shadowBlur = 10;
        }
        for (let i = 0; i < 10; i++) {
          const u1 = u - (0.38 * i) / 10;
          const u0 = u - (0.38 * (i + 1)) / 10;
          if (u1 <= 0) break;
          const f = 1 - i / 10;
          ctx.globalAlpha = f * 0.85;
          ctx.lineWidth = 5 * f + 1;
          seg(Math.max(0, u0), u1, 3);
        }
        const q = B(u);
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = COL;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(q[0], q[1], 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (a >= 3.4 && a < 4.0) {
        const k = (a - 3.4) / 0.6;
        const e = 1 - Math.pow(1 - k, 3);
        ctx.save();
        ctx.globalAlpha = 1 - k;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(hx, hy, p.w * 0.18 + e * p.w * 0.3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    };

    let raf = 0;
    let last = performance.now();
    let nowSec = 0;

    const loop = (ms) => {
      if (!alive || !isVisible || document.hidden) {
        raf = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0, (ms - last) / 1000));
      last = ms;
      nowSec += dt;

      for (const p of P) {
        const tv = p.state === 'walk' ? 1 : p.state === 'locked' ? 0.3 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * 5);
        p.x += p.dir * p.speed * p.v * dt;
        if ((p.x > 110 || p.x < -10) && p.state === 'walk') place(p, false);
        const s = Math.sin(nowSec * Math.PI * p.f + p.ph);
        p.bob = -Math.abs(s) * (1.2 + 2.0 * p.depth) * p.v;
        p.px = (p.x / 100) * W;
        p.pe.style.transform = `translate3d(${Math.round(p.px - p.w / 2)}px, ${Math.round(
          -p.h / 2 + p.bob
        )}px, 0) rotate(${(s * 0.6 * p.v).toFixed(2)}deg)`;
      }

      if (nowSec >= nextAt) startSlot(nowSec);
      ctx.clearRect(0, 0, W, H);

      for (const s of slots) {
        if (!s.p) continue;
        const a = nowSec - s.t0;
        const p = s.p;
        const d = s.d;

        if (s.st < 1 && a >= 0.7) {
          s.st = 1;
          s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span><span>${d.signal}</span>`;
          s.box.className = 'tbox show';
        }
        if (s.st < 2 && a >= 1.5) {
          s.st = 2;
          comp = { d, t0: nowSec, n: -1 };
          if (clab) clab.textContent = d.lab;
          if (ctxt) ctxt.textContent = '';
          if (cbox) cbox.classList.add('show');
        }
        if (s.st < 3 && a >= 2.55) {
          s.st = 3;
          if (comp && comp.d === d) {
            if (cbox) cbox.classList.remove('show');
            comp = null;
          }
          pulseBeacon();
        }
        if (s.st < 4 && a >= 3.4) {
          s.st = 4;
          p.state = 'read';
          p.reached = true;
          p.img.style.filter = `drop-shadow(0 0 12px ${al(0.55)})`;
          p.el.classList.add('hop');
          setTimeout(() => {
            if (alive) p.el.classList.remove('hop');
          }, 450);
        }
        if (s.st < 5 && a >= 4.0) {
          s.st = 5;
          s.box.classList.add('flip');
          setTimeout(() => {
            if (!alive || !s.p) return;
            s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span><span>${d.reply}</span>`;
            s.box.className = 'tbox show';
          }, 140);
        }
        if (s.st < 6 && a >= 5.1) {
          s.st = 6;
          pulseBeacon();
          p.el.classList.add('done');
        }
        if (s.st < 7 && a >= 6.0) {
          s.st = 7;
          s.box.className = 'tbox';
          p.state = 'walk';
          p.el.style.zIndex = String(Math.round(p.t));
          p.img.style.filter = `drop-shadow(0 0 6px ${al(0.35)})`;
        }
        if (a >= 6.4) {
          s.p = null;
          continue;
        }

        const [hx, hy] = headPos(p);
        const clampedTipX = Math.max(165, Math.min(W - 165, hx));
        const clampedTipY = Math.max(crowdTop + 18, hy - p.h * 0.2 - 12);
        s.tip.style.transform = `translate3d(${Math.round(clampedTipX)}px, ${Math.round(
          clampedTipY
        )}px, 0)`;
        drawReach(s, a, nowSec, hx, hy);
      }

      if (comp && ctxt) {
        const L = comp.d.line;
        const n = Math.ceil(Math.min(1, (nowSec - comp.t0) / 0.75) * L.length);
        if (n !== comp.n) {
          comp.n = n;
          ctxt.textContent = L.slice(0, n);
        }
      }

      raf = requestAnimationFrame(loop);
    };

    let observer = null;
    const resumeLoop = () => {
      if (isVisible && !document.hidden && !raf && alive) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisible = Boolean(entries[0] && entries[0].isIntersecting);
          resumeLoop();
        },
        { threshold: 0.05 }
      );
      observer.observe(root);
    }

    document.addEventListener('visibilitychange', resumeLoop);
    raf = requestAnimationFrame(loop);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', resumeLoop);
      if (observer) observer.disconnect();
      if (ro) ro.disconnect();
      else window.removeEventListener('resize', measure);
      slots.forEach((s) => s.tip.remove());
      crowd.innerHTML = '';
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="traps-stage rounded-[28px] border border-black/[0.06] shadow-[0_8px_32px_rgba(0,0,0,0.04)] pt-8 sm:pt-10 px-4 sm:px-8"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3] bg-[#0071E3]/[0.08] px-3.5 py-1.5 rounded-full mb-3">
          <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
          <span>Наглядный разбор нарушений ТК РФ</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] leading-tight mb-2.5">
          Уловки работодателей, которые{' '}
          <span className="text-[#0071E3]">останавливает закон.</span>
        </h2>

        <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed mb-5 max-w-2xl mx-auto">
          Смотрите, как работает правовая защита на практике: на каждую незаконную уловку на
          подработке существует конкретная статья Трудового кодекса РФ.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenClaim}
            className="pp-btn inline-flex items-center gap-2 bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold px-6 py-3 rounded-full cursor-pointer shadow-sm"
          >
            <FileText className="w-4 h-4" />
            <span>Составить претензию</span>
          </button>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center mt-7 mb-2">
        <div
          ref={beaconRef}
          className="btile w-14 h-14 rounded-2xl bg-[#0071E3] text-white flex items-center justify-center shadow-[0_0_0_5px_rgba(255,255,255,0.9),0_14px_28px_-10px_rgba(0,113,227,0.75)]"
        >
          <ShieldCheck className="w-7 h-7" />
        </div>
        <div className="h-9 mt-2.5 flex items-center justify-center">
          <div ref={cboxRef} className="cbox">
            <span ref={clabRef} className="lab" />
            <span ref={ctxtRef} className="font-medium" />
          </div>
        </div>
      </div>

      <div ref={crowdRef} className="crowd-layer z-[2]" aria-hidden="true" />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
        aria-hidden="true"
      />
    </section>
  );
});

const VALID_TABS = new Set([
  'overview',
  'calculator',
  'documents',
  'radar',
  'traps',
  'resources',
  'privacy',
  '404'
]);
const PROTECTED_TABS = new Set(['calculator', 'documents', 'radar', 'traps']);
const CHECKLIST_STORAGE_KEY = 'pravopodrostka_checklist_v1';
const THEME_STORAGE_KEY = 'pravopodrostka_theme_v1';
const PRIVACY_ACCEPTED_STORAGE_KEY = 'pravopodrostka_privacy_accepted_v1';
const SUPPORT_EMAILS = ['spartaksarkisyan22@gmail.com', 'a75379995@gmail.com'];
const SUPPORT_MAIL_SUBJECT = encodeURIComponent('Обращение с сайта «ПравоПодростка 14–17»');
const getSupportMailto = (email) => `mailto:${email}?subject=${SUPPORT_MAIL_SUBJECT}`;
const SUPPORT_ALL_MAILTO = `mailto:${SUPPORT_EMAILS.join(',')}?subject=${SUPPORT_MAIL_SUBJECT}`;

const SEO_METADATA = {
  overview: {
    title: 'ПравоПодростка 14–17 — Трудовые и гражданские права подростков (ТК РФ и ГК РФ)',
    description:
      'Понятный навигатор по правам подростков 14–17 лет: калькулятор часов подработки, готовое согласие родителей, разбор уловок работодателей и правила банковских карт с 14 лет.',
    keywords:
      'право подростка, права подростков 14 17, подработка для подростков, работа с 14 лет, глава 42 ТК РФ, статья 26 ГК РФ, карта с 14 лет, согласие родителей на работу'
  },
  calculator: {
    title: 'Калькулятор подработки 14–17 лет — Проверка графика смен по ТК РФ',
    description:
      'Проверьте законность часов смены, недельной нагрузки, испытательного срока и условий подработки в 14, 15, 16 и 17 лет по статьям 70, 92, 94 ТК РФ.',
    keywords:
      'калькулятор подработки для подростков, сколько часов можно работать в 14 лет, график работы несовершеннолетних, испытательный срок до 18 лет, ст 92 94 ТК РФ'
  },
  documents: {
    title: 'Конструктор документов — Согласие родителей на работу и заявление работодателю',
    description:
      'Бесплатный генератор юридических документов для подростков: письменное согласие родителя на работу в 14–15 лет (ст. 63 ТК РФ) и требование об оплате стажировки.',
    keywords:
      'согласие родителей на работу образец, согласие на трудоустройство несовершеннолетнего, заявление об оплате стажировки, отпуск несовершеннолетним 31 день'
  },
  radar: {
    title: 'Шкала прав 14, 16, 18 лет и банковские карты с 14 лет — Статья 26 ГК РФ',
    description:
      'Какие сделки подросток может совершать самостоятельно с 14 лет, правила открытия банковской карты и вклада, распоряжение зарплатой и защита от дропперства.',
    keywords:
      'права с 14 лет, дееспособность несовершеннолетних, банковская карта с 14 лет закон, распоряжение заработком подростка, эмансипация с 16 лет'
  },
  traps: {
    title: 'Ловушки работодателей при приеме подростков на работу — Как защитить права',
    description:
      'Разбор 5 незаконных уловок при найме подростков: бесплатная стажировка, штрафы за опоздания, испытательный срок и работа без договора.',
    keywords:
      'бесплатная стажировка законно ли, штрафы на работе для подростков, обман подростков на подработке, увольнение несовершеннолетнего ст 269 ТК РФ'
  },
  resources: {
    title: 'Полезные официальные источники РФ — ПравоПодростка 14–17',
    description:
      'Прямые ссылки на официальный сайт Президента РФ, Онлайнинспекцию.рф, Уполномоченного по правам ребёнка, Госуслуги, портал Банка России и базу законов.',
    keywords:
      'сайт президента РФ, онлайнинспекция рф, уполномоченный по правам ребенка, финкульт, госуслуги, право гов ру'
  },
  privacy: {
    title: 'Политика конфиденциальности — ПравоПодростка 14–17',
    description:
      'Порядок работы сервиса ПравоПодростка 14–17 без регистрации и сбора персональных данных несовершеннолетних пользователей.',
    keywords: 'политика конфиденциальности, защита данных несовершеннолетних, ПравоПодростка'
  },
  '404': {
    title: 'Страница не найдена (404) — ПравоПодростка 14–17',
    description:
      'Запрошенная страница не найдена. Вернитесь на главную страницу навигатора по правам подростков.',
    keywords: 'ПравоПодростка 14 17, ТК РФ, ГК РФ'
  }
};

const CHANGELOG_ITEMS = [
  {
    date: 'Обновление 1.9',
    title: 'Официальные источники и согласие с Политикой',
    desc: 'Добавлен каталог государственных ресурсов РФ (Президент РФ, Онлайнинспекция.рф, Госуслуги) и окно Политики конфиденциальности перед первым использованием инструментов.'
  },
  {
    date: 'Обновление 1.8',
    title: 'Светлая, тёмная и цветобезопасная темы',
    desc: 'В левом нижнем углу появилось меню выбора темы: Светлая, Тёмная и Для дальтоников.'
  },
  {
    date: 'Обновление 1.7',
    title: 'Быстрый интерактивный обзор сайта',
    desc: 'На главном экране появилась анимированная демонстрация всех ключевых разделов.'
  },
  {
    date: 'Обновление 1.6',
    title: 'Новый логотип со щитом и анимация кнопок',
    desc: 'Добавлен фирменный векторный логотип «14–17 ПРАВОПОДРОСТКА» с живой галочкой.'
  },
  {
    date: 'Обновление 1.5',
    title: 'Разбор ловушек работодателей',
    desc: 'В раздел «Ловушки работодателей» добавлена интерактивная сцена с разбором 5 частых нарушений ТК РФ.'
  },
  {
    date: 'Запуск 1.0',
    title: 'Публикация сайта в интернете',
    desc: 'Запущены калькулятор подработки, конструктор документов, шкала прав 14/16/18 и симулятор финансов.'
  }
];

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

const NAV_ITEMS = [
  { id: 'overview', label: 'Обзор', icon: Shield },
  { id: 'calculator', label: 'Калькулятор подработки', icon: Calculator },
  { id: 'documents', label: 'Конструктор документов', icon: FileText },
  { id: 'radar', label: 'Шкала прав и финансы', icon: Scale },
  { id: 'traps', label: 'Ловушки работодателей', icon: AlertTriangle },
  { id: 'resources', label: 'Источники', icon: ExternalLink }
];

const SITE_MODULES = [
  {
    id: 'mod-calc',
    targetTab: 'calculator',
    icon: Calculator,
    title: 'Калькулятор подработки',
    description:
      'Проверка графика смен, испытательного срока и условий вакансии по нормам Трудового кодекса РФ.',
    highlights: ['Лимит часов для 14, 15, 16 и 17 лет', 'Раздельный расчёт для учёбы и каникул'],
    lawRef: 'Ст. 70, 92, 94 ТК РФ'
  },
  {
    id: 'mod-docs',
    targetTab: 'documents',
    icon: FileText,
    title: 'Конструктор документов',
    description:
      'Готовые заявления и согласия с копированием текста, выгрузкой в .txt и печатью прямо из браузера.',
    highlights: [
      'Согласие родителей на работу в 14–15 лет',
      'Требование оплаты стажировки и отпуска'
    ],
    lawRef: 'Ст. 63, 67, 267 ТК РФ'
  },
  {
    id: 'mod-radar',
    targetTab: 'radar',
    icon: Scale,
    title: 'Шкала прав 14 / 16 / 18',
    description:
      'Наглядное сравнение расширения дееспособности и юридической ответственности по возрастам.',
    highlights: ['Самостоятельный договор с 16 лет', 'Условия эмансипации несовершеннолетних'],
    lawRef: 'Ст. 21, 26, 27 ГК РФ'
  },
  {
    id: 'mod-finance',
    targetTab: 'radar',
    scrollToFinance: true,
    icon: CreditCard,
    title: 'Карты и финансы с 14 лет',
    description:
      'Симулятор финансовых сделок: покупки на свой заработок, вклады, возврат товара и защита от дропперства.',
    highlights: ['Распоряжение зарплатой и вкладом', 'Защита от мошеннических переводов'],
    lawRef: 'П. 2 ст. 26 ГК РФ'
  },
  {
    id: 'mod-traps',
    targetTab: 'traps',
    icon: AlertTriangle,
    title: 'Ловушки работодателей',
    description:
      'Разбор 5 незаконных уловок при найме подростков и готовые вежливые ответы со ссылкой на закон.',
    highlights: ['Запрет штрафов и бесплатных стажировок', 'Защита от незаконного увольнения'],
    lawRef: 'Ст. 16, 192, 244 ТК РФ'
  },
  {
    id: 'mod-resources',
    targetTab: 'resources',
    icon: ExternalLink,
    title: 'Официальные источники РФ',
    description:
      'Прямые ссылки на сайт Президента РФ, Онлайнинспекцию.рф, Госуслуги, портал ЦБ РФ и базу законов.',
    highlights: ['kremlin.ru и pravo.gov.ru', 'Подача жалобы через Онлайнинспекцию.рф'],
    lawRef: 'Госпорталы РФ'
  }
];

const CHECKLIST_ITEMS = [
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

const RADAR_DATA = {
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

const FINANCE_SCENARIOS = {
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

const EMPLOYER_TRAPS = [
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

const PRIVACY_SECTIONS = [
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

const FAQ_ITEMS = [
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
  const getTabFromHash = () => {
    try {
      const raw = (window.location.hash || '').replace(/^#/, '').trim();
      if (!raw) return 'overview';
      return VALID_TABS.has(raw) ? raw : '404';
    } catch {
      return 'overview';
    }
  };

  const [activeTab, setActiveTab] = useState(getTabFromHash);
  const [theme, setTheme] = useState(() => {
    const saved = readStorage(THEME_STORAGE_KEY, 'light');
    return saved === 'dark' || saved === 'colorblind' ? saved : 'light';
  });

  const [privacyAccepted, setPrivacyAccepted] = useState(
    () => readStorage(PRIVACY_ACCEPTED_STORAGE_KEY) === '1'
  );
  const [pendingConsentAction, setPendingConsentAction] = useState(null);

  const [toastMessage, setToastMessage] = useState('');
  const [secretLogs, setSecretLogs] = useState([]);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showChangelog, setShowChangelog] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [tourPlaySignal, setTourPlaySignal] = useState(0);

  const financeSectionRef = useRef(null);
  const videoTourRef = useRef(null);
  const secretTimersRef = useRef([]);
  const logoClickRef = useRef({ count: 0, timer: null });
  const secretScenarioIdxRef = useRef(0);
  const toastTimerRef = useRef(null);

  const isDark = theme === 'dark';
  const isCB = theme === 'colorblind';
  const primaryAccent = isCB ? '#005AB5' : '#0071E3';

  useEffect(() => {
    writeStorage(THEME_STORAGE_KEY, theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#070B14' : '#F5F5F7');
    }
  }, [theme]);

  const performNavigation = useCallback((tabId, options = {}) => {
    const nextTab = VALID_TABS.has(tabId) ? tabId : '404';
    setActiveTab(nextTab);
    try {
      if (window.location.hash !== `#${nextTab}`) {
        window.history.replaceState(null, '', `#${nextTab}`);
      }
    } catch {
      // ignore
    }
    if (options.scrollToFinance) {
      setTimeout(() => {
        if (financeSectionRef.current) {
          financeSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const navigateTo = useCallback(
    (tabId, options = {}) => {
      const nextTab = VALID_TABS.has(tabId) ? tabId : '404';
      if (PROTECTED_TABS.has(nextTab) && !privacyAccepted && !options.bypassPrivacy) {
        setPendingConsentAction({ type: 'tab', tabId: nextTab, options });
        return;
      }
      performNavigation(nextTab, options);
    },
    [privacyAccepted, performNavigation]
  );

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
    performNavigation('overview');

    const tracker = logoClickRef.current;
    tracker.count += 1;
    if (tracker.timer) clearTimeout(tracker.timer);

    if (tracker.count >= 3) {
      tracker.count = 0;
      triggerSecretLogoSequence();
      return;
    }

    tracker.timer = setTimeout(() => {
      tracker.count = 0;
    }, 650);
  }, [performNavigation, triggerSecretLogoSequence]);

  useEffect(() => {
    return () => {
      secretTimersRef.current.forEach((id) => clearTimeout(id));
      if (logoClickRef.current.timer) clearTimeout(logoClickRef.current.timer);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => setActiveTab(getTabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const meta = SEO_METADATA[activeTab] || SEO_METADATA.overview;
    document.title = meta.title;

    const upsertMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('description', meta.description);
    upsertMeta('keywords', meta.keywords);
  }, [activeTab]);

  useEffect(() => {
    const shieldSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 48"><rect width="44" height="48" rx="11" fill="#0071E3"/><path d="M22 6L9 11.3V22.2C9 31.4 14.6 38.7 22 41.2C29.4 38.7 35 31.4 35 22.2V11.3L22 6Z" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linejoin="round"/><path d="M15.5 23.8L20 28.3L29.5 18.5" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const dataUri = `data:image/svg+xml,${encodeURIComponent(shieldSvg)}`;

    let link = document.querySelector("link[rel*='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = dataUri;
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2800);
  }, []);

  const copyText = useCallback(
    (text, message) => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard
            .writeText(text)
            .then(() => showToast(message))
            .catch(() => showToast(message));
          return;
        }
      } catch {
        // fallback
      }
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
      showToast(message);
    },
    [showToast]
  );

  const handleOpenModule = useCallback(
    (item) => navigateTo(item.targetTab, { scrollToFinance: Boolean(item.scrollToFinance) }),
    [navigateTo]
  );

  const [checklist, setChecklist] = useState(() => {
    const saved = readStorage(CHECKLIST_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length === 5) return parsed;
      } catch {
        // ignore malformed state
      }
    }
    return [false, false, false, false, false];
  });

  useEffect(() => {
    writeStorage(CHECKLIST_STORAGE_KEY, JSON.stringify(checklist));
  }, [checklist]);

  const clearLocalStorageData = useCallback(() => {
    removeStorage(CHECKLIST_STORAGE_KEY);
    setChecklist([false, false, false, false, false]);
    showToast('Локальные данные чек-листа очищены');
  }, [showToast]);

  const handleAcceptPrivacy = useCallback(() => {
    setPrivacyAccepted(true);
    writeStorage(PRIVACY_ACCEPTED_STORAGE_KEY, '1');
    const action = pendingConsentAction;
    setPendingConsentAction(null);
    if (!action) {
      showToast('Согласие с Политикой конфиденциальности сохранено');
      return;
    }
    if (action.type === 'tab') {
      performNavigation(action.tabId, action.options);
    } else if (action.type === 'checklist') {
      setChecklist((prev) => {
        const next = [...prev];
        next[action.index] = !next[action.index];
        return next;
      });
    }
  }, [pendingConsentAction, performNavigation, showToast]);

  const handleRevokePrivacy = useCallback(() => {
    setPrivacyAccepted(false);
    removeStorage(PRIVACY_ACCEPTED_STORAGE_KEY);
    showToast('Согласие сброшено — окно Политики снова появится при открытии инструментов');
  }, [showToast]);

  const completedChecks = checklist.filter(Boolean).length;
  const checkProgress = Math.round((completedChecks / checklist.length) * 100);

  const [age, setAge] = useState(16);
  const [period, setPeriod] = useState('study');
  const [shiftHours, setShiftHours] = useState(6);
  const [weekHours, setWeekHours] = useState(24);
  const [hasProbation, setHasProbation] = useState(true);
  const [hasNight, setHasNight] = useState(false);
  const [hasFine, setHasFine] = useState(false);
  const [hasMed, setHasMed] = useState(false);
  const [hasHeavy, setHasHeavy] = useState(false);

  const applyCalcPreset = useCallback((presetType) => {
    if (presetType === 'violation_demo') {
      setAge(16);
      setPeriod('study');
      setShiftHours(6);
      setWeekHours(24);
      setHasProbation(true);
      setHasNight(false);
      setHasFine(false);
      setHasMed(false);
      setHasHeavy(false);
    } else if (presetType === 'ok_14') {
      setAge(14);
      setPeriod('holiday');
      setShiftHours(4);
      setWeekHours(20);
      setHasProbation(false);
      setHasNight(false);
      setHasFine(false);
      setHasMed(false);
      setHasHeavy(false);
    }
  }, []);

  const analysis = useMemo(() => {
    const shift = Math.max(0, Number(shiftHours) || 0);
    const week = Math.max(0, Number(weekHours) || 0);
    let maxShift = 0;
    let maxWeek = 0;

    if (period === 'holiday') {
      maxWeek = age <= 15 ? 24 : 35;
      maxShift = age === 14 ? 4 : age === 15 ? 5 : 7;
    } else {
      maxWeek = age <= 15 ? 12 : 17.5;
      maxShift = age <= 15 ? 2.5 : 4;
    }

    const violations = [];
    if (shift > maxShift) {
      violations.push(
        `Превышена длительность смены: указано ${shift} ч при допустимом максимуме ${maxShift} ч в день для возраста ${age} лет (ст. 94 ТК РФ).`
      );
    }
    if (week > maxWeek) {
      violations.push(
        `Превышена недельная нагрузка: указано ${week} ч при допустимом максимуме ${maxWeek} ч в неделю (ст. 92 ТК РФ).`
      );
    }
    if (hasProbation) {
      violations.push(
        'Запрет испытательного срока: согласно абз. 4 ч. 4 ст. 70 ТК РФ испытание при приеме на работу не устанавливается для лиц моложе 18 лет.'
      );
    }
    if (hasNight) {
      violations.push(
        'Запрет ночных смен и переработок: по ст. 96 и ст. 268 ТК РФ несовершеннолетних запрещено привлекать к работе с 22:00 до 06:00 и сверхурочно.'
      );
    }
    if (hasFine) {
      violations.push(
        'Незаконные штрафы: ст. 192 ТК РФ разрешает только замечание, выговор или увольнение — денежные удержания из зарплаты запрещены.'
      );
    }
    if (hasMed) {
      violations.push(
        'Нарушение порядка медосмотра: согласно ст. 266 ТК РФ обязательный предварительный медосмотр до 18 лет оплачивает работодатель.'
      );
    }
    if (hasHeavy) {
      violations.push(
        'Запрещенные виды работ: ст. 265 ТК РФ запрещает труд несовершеннолетних на работах с вредными условиями, переноской тяжестей сверх норм и в торговле спиртным/табаком.'
      );
    }
    return {
      shift,
      week,
      maxShift,
      maxWeek,
      shiftOver: shift > maxShift,
      weekOver: week > maxWeek,
      shiftPct: Math.min(100, (shift / Math.max(maxShift, 1)) * 100),
      weekPct: Math.min(100, (week / Math.max(maxWeek, 1)) * 100),
      violations
    };
  }, [age, period, shiftHours, weekHours, hasProbation, hasNight, hasFine, hasMed, hasHeavy]);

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

  const [selectedAgeRadar, setSelectedAgeRadar] = useState(14);
  const [financeScenario, setFinanceScenario] = useState('card14');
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

  const currentFinance = FINANCE_SCENARIOS[financeScenario] || FINANCE_SCENARIOS.card14;

  return (
    <div
      data-theme={theme}
      style={{
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
      className="pp-app min-h-screen bg-[#F5F5F7] text-[#1D1D1F] flex flex-col relative antialiased transition-colors duration-300"
    >
      <StaticStyles />
      <ScrollProgressBar accent={primaryAccent} />

      <GradientASCII theme={theme} />

      <header className="w-full bg-[#F5F5F7]/80 backdrop-blur-xl border-b border-black/[0.06] sticky top-0 z-40">
        <div className="w-full px-4 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-4 overflow-x-auto pp-no-scrollbar">
          <button
            type="button"
            onClick={handleLogoClick}
            className="brand-logo-btn flex items-center gap-3 text-left shrink-0 cursor-pointer group"
          >
            <BrandLogo theme={theme} />
            <span className="hidden xl:inline text-xs font-medium text-[#6E6E73] border-l border-black/10 pl-3 whitespace-nowrap">
              ТК РФ и ГК РФ
            </span>
          </button>

          <nav className="flex items-center gap-1 bg-black/[0.045] p-1 rounded-full shrink-0 flex-nowrap">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1D1D1F] font-semibold shadow-sm'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#0071E3]' : ''}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        key={activeTab}
        className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-8 pp-tab-enter"
      >
        {activeTab === 'overview' && (
          <div className="space-y-10">
            <section className="relative py-1 sm:py-3 text-center">
              <div
                className="pointer-events-none absolute inset-0 -z-10"
                style={{
                  background: isDark
                    ? 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(7, 11, 20, 0.88) 0%, rgba(7, 11, 20, 0.45) 65%, rgba(7, 11, 20, 0) 100%)'
                    : 'radial-gradient(ellipse 75% 65% at 50% 48%, rgba(245, 245, 247, 0.9) 0%, rgba(245, 245, 247, 0.48) 65%, rgba(245, 245, 247, 0) 100%)'
                }}
              />

              <div className="max-w-5xl mx-auto">
                <TechText text="ПРАВО 14–17" theme={theme} />
              </div>

              <div className="max-w-3xl mx-auto mt-1 px-2">
                <div className="pp-hero-item pp-delay-1 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0071E3] bg-white/85 backdrop-blur-md border border-black/[0.07] px-4 py-1.5 rounded-full mb-3.5 shadow-sm">
                  <span>Глава 42 ТК РФ</span>
                  <span className="opacity-30">•</span>
                  <span>Статья 26 ГК РФ</span>
                </div>

                <h1 className="pp-hero-item pp-delay-2 text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-[#1D1D1F] leading-[1.1] mb-3.5">
                  Трудовые и гражданские права подростков понятным языком.
                </h1>

                <p className="pp-hero-item pp-delay-3 text-[#6E6E73] text-base sm:text-lg lg:text-[18px] font-normal leading-relaxed mb-6 max-w-2xl mx-auto">
                  Проверьте законность графика первой подработки за одну минуту, соберите готовое
                  согласие родителей или заявление работодателю и разберитесь с банковскими картами
                  с 14 лет.
                </p>

                <div className="pp-hero-item pp-delay-4 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('calculator')}
                    style={{ backgroundColor: primaryAccent }}
                    className="pp-btn inline-flex items-center gap-2 text-white font-semibold px-7 py-3 rounded-full text-sm sm:text-base shadow-sm cursor-pointer"
                  >
                    <span>Проверить вакансию</span>
                    <ArrowRight className="w-4 h-4 pp-arrow" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('documents')}
                    className="pp-btn inline-flex items-center gap-2 bg-white/95 hover:bg-white text-[#1D1D1F] border border-black/[0.08] font-semibold px-7 py-3 rounded-full text-sm sm:text-base shadow-sm cursor-pointer"
                  >
                    <span>Собрать документ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTourPlaySignal((s) => s + 1);
                      if (videoTourRef.current) {
                        videoTourRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className="pp-btn inline-flex items-center gap-2 bg-[#0071E3]/[0.09] hover:bg-[#0071E3]/[0.15] text-[#0071E3] border border-[#0071E3]/20 font-semibold px-6 py-3 rounded-full text-sm sm:text-base cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Быстрый обзор</span>
                  </button>
                </div>
              </div>
            </section>

            <RevealSection>
              <div ref={videoTourRef} className="relative z-10">
                <SiteVideoTour
                  onNavigate={navigateTo}
                  playSignal={tourPlaySignal}
                  theme={theme}
                />
              </div>
            </RevealSection>

            <RevealSection>
              <section className="relative z-10 bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <div className="max-w-3xl mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                    Навигация по сервису
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                    Все инструменты в одном месте
                  </h2>
                  <p className="text-sm sm:text-base text-[#6E6E73] mt-1">
                    Выберите нужный раздел, чтобы проверить условия подработки, оформить бланк или
                    разобраться в правах по ТК РФ и ГК РФ.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {SITE_MODULES.map((item) => {
                    const IconComponent = item.icon || Shield;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOpenModule(item)}
                        className="pp-card-hover group text-left rounded-2xl bg-[#F5F5F7]/90 border border-black/[0.06] hover:border-[#0071E3]/40 p-5 sm:p-6 flex flex-col justify-between gap-4 cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3.5">
                            <span className="w-10 h-10 rounded-xl bg-white text-[#0071E3] group-hover:bg-[#0071E3] group-hover:text-white flex items-center justify-center shadow-sm transition-colors shrink-0">
                              <IconComponent className="w-5 h-5" />
                            </span>
                            <span className="text-[11px] font-semibold text-[#6E6E73] bg-white border border-black/[0.06] px-2.5 py-1 rounded-full">
                              {item.lawRef}
                            </span>
                          </div>

                          <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug mb-1.5">
                            {item.title}
                          </h3>

                          <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed mb-3.5">
                            {item.description}
                          </p>

                          <ul className="space-y-1.5 text-xs text-[#1D1D1F]/85">
                            {item.highlights.map((hl, hIdx) => (
                              <li key={hIdx} className="flex items-start gap-2">
                                <span
                                  className="w-1.5 h-1.5 rounded-full shrink-0 mt-1.5"
                                  style={{ backgroundColor: primaryAccent }}
                                />
                                <span className="leading-snug">{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-3.5 border-t border-black/[0.06] flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0071E3]">
                          <span>Открыть раздел</span>
                          <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </RevealSection>

            <RevealSection>
              <section className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                      Самопроверка перед началом работы
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                      Чек-лист безопасности перед выходом на первую смену
                    </h2>
                    <p className="text-sm sm:text-base text-[#6E6E73] mt-1">
                      Отметьте пункты, которые вы проверили у работодателя (прогресс сохраняется
                      автоматически):
                    </p>
                  </div>

                  {completedChecks > 0 && (
                    <button
                      type="button"
                      onClick={() => setChecklist([false, false, false, false, false])}
                      className="pp-btn inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] px-3.5 py-2 rounded-full cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Сбросить отметки</span>
                    </button>
                  )}
                </div>

                <div className="w-full h-2.5 bg-[#F5F5F7] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full transition-all duration-300 rounded-full"
                    style={{ width: `${checkProgress}%`, backgroundColor: primaryAccent }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-medium mb-6">
                  <span className="text-[#0071E3]">
                    Выполнено: {completedChecks} из {checklist.length} ({checkProgress}%)
                  </span>
                  <span className="text-[#6E6E73]">
                    {completedChecks === checklist.length
                      ? 'Все базовые гарантии ТК РФ подтверждены!'
                      : 'Проверьте каждый пункт до подписания бумаг'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {CHECKLIST_ITEMS.map((item, index) => (
                    <label
                      key={index}
                      className={`pp-card-hover flex items-start gap-3.5 p-4 rounded-2xl border transition-all cursor-pointer ${
                        checklist[index]
                          ? 'bg-[#0071E3]/[0.06] border-[#0071E3]/25'
                          : 'bg-[#F5F5F7]/80 border-transparent hover:bg-[#F5F5F7]'
                      } ${index === CHECKLIST_ITEMS.length - 1 ? 'md:col-span-2' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={checklist[index]}
                        onChange={() => {
                          if (!privacyAccepted) {
                            setPendingConsentAction({ type: 'checklist', index });
                            return;
                          }
                          const next = [...checklist];
                          next[index] = !next[index];
                          setChecklist(next);
                        }}
                        className="sr-only"
                      />
                      <span
                        style={
                          checklist[index]
                            ? { backgroundColor: primaryAccent, borderColor: primaryAccent }
                            : undefined
                        }
                        className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                          checklist[index]
                            ? 'text-white'
                            : 'bg-white border-black/20'
                        }`}
                        aria-hidden="true"
                      >
                        {checklist[index] && (
                          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
                            <path
                              d="M3.5 8.5L6.5 11.5L12.5 4.5"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="pp-check-draw"
                            />
                          </svg>
                        )}
                      </span>
                      <div className="text-sm sm:text-base">
                        <div className="font-semibold text-[#1D1D1F]">{item.title}</div>
                        <div className="text-[#6E6E73] text-xs sm:text-sm mt-0.5">{item.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </section>
            </RevealSection>

            <RevealSection>
              <section className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <div className="max-w-3xl mb-6">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                    База знаний
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] mb-1.5">
                    Частые вопросы о работе и деньгах до 18 лет
                  </h2>
                </div>

                <div className="divide-y divide-black/[0.07] border-t border-b border-black/[0.07]">
                  {FAQ_ITEMS.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={idx} className="py-4 sm:py-5">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                          className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                        >
                          <span className="text-base sm:text-lg font-semibold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                            {faq.q}
                          </span>
                          <span
                            className={`w-8 h-8 rounded-full bg-[#F5F5F7] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 bg-[#0071E3]/10 text-[#0071E3]' : 'text-[#6E6E73]'
                            }`}
                          >
                            <ChevronDown className="w-4 h-4" />
                          </span>
                        </button>
                        <div className={`pp-accordion ${isOpen ? 'is-open' : ''}`}>
                          <div>
                            <p className="pt-3 text-sm sm:text-base text-[#6E6E73] leading-relaxed pr-4 sm:pr-12">
                              {faq.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </RevealSection>

            <RevealSection>
              <section className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
                <div className="max-w-3xl mb-7">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1.5">
                    План развития проекта
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] mb-2.5">
                    Что мы хотим добавить в будущих обновлениях
                  </h2>
                  <p className="text-[#6E6E73] text-base sm:text-lg leading-relaxed">
                    Мы продолжаем развивать «ПравоПодростка 14–17» с полным соблюдением нашей
                    Политики конфиденциальности.
                  </p>
                </div>

                <div className="pp-card-hover rounded-2xl bg-[#F5F5F7]/90 border border-[#0071E3]/20 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        style={{ backgroundColor: primaryAccent }}
                        className="w-11 h-11 rounded-2xl text-white shadow-sm flex items-center justify-center"
                      >
                        <Shield className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold text-[#0071E3] bg-[#0071E3]/10 px-3 py-1 rounded-full">
                        В планах
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F] leading-snug mb-2.5">
                      Конструктор жалобы в трудовую инспекцию
                    </h3>
                    <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                      Если работодатель отказывается оплачивать отработанные смены даже после
                      письменной претензии, сервис поможет пошагово сформировать официальное
                      обращение в Государственную инспекцию труда (ГИТ) прямо в браузере.
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-black/[0.06] text-xs font-medium text-[#0071E3]">
                    Пошаговый алгоритм защиты при невыплате зарплаты
                  </div>
                </div>
              </section>
            </RevealSection>

            <RevealSection>
              <section className="pp-card-hover bg-white/95 rounded-2xl border border-black/[0.08] p-6 sm:p-9 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-start gap-4 max-w-2xl">
                  <div
                    style={{ backgroundColor: primaryAccent }}
                    className="w-12 h-12 rounded-2xl text-white flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] mb-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Проверка за 1 минуту</span>
                    </div>
                    <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] leading-tight mb-1.5">
                      Уже нашли подработку или идёте на собеседование?
                    </h2>
                    <p className="text-[#6E6E73] text-sm sm:text-base leading-relaxed">
                      Проверьте предложенный график и условия в калькуляторе прямо сейчас или
                      изучите 5 главных ловушек работодателей.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => navigateTo('calculator')}
                    style={{ backgroundColor: primaryAccent }}
                    className="pp-btn inline-flex items-center gap-2 text-white font-semibold px-6 py-3.5 rounded-full text-sm sm:text-base shadow-sm cursor-pointer"
                  >
                    <span>Открыть калькулятор</span>
                    <ArrowRight className="w-4 h-4 pp-arrow" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('traps')}
                    className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] border border-black/[0.08] font-medium px-6 py-3.5 rounded-full text-sm sm:text-base cursor-pointer"
                  >
                    <span>Ловушки работодателей</span>
                  </button>
                </div>
              </section>
            </RevealSection>
          </div>
        )}

        {activeTab === 'calculator' && (
          <div className="space-y-6">
            <div className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                    Глава 42 Трудового кодекса РФ
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] mb-1.5">
                    Калькулятор законности условий подработки
                  </h2>
                  <p className="text-sm sm:text-base text-[#6E6E73]">
                    Укажите ваш возраст, режим работы и условия работодателя — алгоритм проверит их
                    по статьям 63, 70, 92, 94, 192, 265, 266 и 268 ТК РФ.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-[#6E6E73] mr-1">Примеры:</span>
                  <button
                    type="button"
                    onClick={() => applyCalcPreset('violation_demo')}
                    className="pp-btn text-xs font-medium bg-[#FFF5F5] text-[#D70015] border border-[#FF3B30]/20 px-3 py-1.5 rounded-full cursor-pointer"
                  >
                    16 лет • Учеба 6 ч + испытание
                  </button>
                  <button
                    type="button"
                    onClick={() => applyCalcPreset('ok_14')}
                    className="pp-btn text-xs font-medium bg-[#F2FBF5] text-[#1B873F] border border-[#34C759]/25 px-3 py-1.5 rounded-full cursor-pointer"
                  >
                    14 лет • Каникулы 4 ч
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
1. Ваш возраст (полных лет)
                    </label>
                    <select
                      value={age}
                      onChange={(e) => setAge(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 text-sm"
                    >
                      <option value={14}>14 лет (с письменного согласия родителя)</option>
                      <option value={15}>15 лет (в свободное от учебы время)</option>
                      <option value={16}>16 лет (самостоятельный договор)</option>
                      <option value={17}>17 лет</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
2. Период работы
                    </label>
                    <select
                      value={period}
                      onChange={(e) => setPeriod(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 text-sm"
                    >
                      <option value="study">Учебное время (совмещение с учебой)</option>
                      <option value="holiday">Летние или иные каникулы</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
3. Смена (ч/день)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="16"
                        step="0.5"
                        value={shiftHours}
                        onChange={(e) => setShiftHours(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
4. В неделю (часов)
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="60"
                        step="0.5"
                        value={weekHours}
                        onChange={(e) => setWeekHours(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30 text-sm"
                      />
                    </div>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <div className="text-sm font-medium text-[#1D1D1F]">
5. Дополнительные условия работодателя:
                    </div>
                    {[
                      [
                        hasProbation,
                        setHasProbation,
                        'Устанавливают испытательный срок или бесплатную стажировку'
                      ],
                      [
                        hasNight,
                        setHasNight,
                        'Есть ночные смены (с 22:00 до 06:00) или сверхурочные'
                      ],
                      [hasFine, setHasFine, 'Есть денежные штрафы за опоздания или бой посуды'],
                      [hasMed, setHasMed, 'Просят оплатить предварительный медосмотр за свой счет'],
                      [
                        hasHeavy,
                        setHasHeavy,
                        'Постоянный подъем тяжестей или продажа спиртного / табака'
                      ]
                    ].map(([val, setter, label], idx) => (
                      <label
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#1D1D1F] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={val}
                          onChange={(e) => setter(e.target.checked)}
                          className="mt-1 accent-[#0071E3]"
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="rounded-2xl p-4 sm:p-5 bg-[#F5F5F7] border border-black/[0.06] space-y-3">
                    <div>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                        <span className="font-medium text-[#1D1D1F]">Длительность смены</span>
                        <span
                          className={`font-bold tabular-nums ${
                            analysis.shiftOver ? 'text-[#D70015]' : 'text-[#1B873F]'
                          }`}
                        >
                          {analysis.shift} ч / макс. {analysis.maxShift} ч
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300 ease-out"
                          style={{
                            width: `${analysis.shiftPct}%`,
                            backgroundColor: analysis.shiftOver
                              ? isCB
                                ? '#C85000'
                                : '#D70015'
                              : primaryAccent
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                        <span className="font-medium text-[#1D1D1F]">Нагрузка в неделю</span>
                        <span
                          className={`font-bold tabular-nums ${
                            analysis.weekOver ? 'text-[#D70015]' : 'text-[#1B873F]'
                          }`}
                        >
                          {analysis.week} ч / макс. {analysis.maxWeek} ч
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300 ease-out"
                          style={{
                            width: `${analysis.weekPct}%`,
                            backgroundColor: analysis.weekOver
                              ? isCB
                                ? '#C85000'
                                : '#D70015'
                              : primaryAccent
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  {analysis.violations.length === 0 ? (
                    <div
                      key="calc-ok"
                      className="pp-pop-bounce rounded-3xl p-6 sm:p-7 bg-[#F2FBF5] border border-[#34C759]/25"
                    >
                      <div className="flex items-center gap-2.5 text-[#1B873F] font-semibold text-xl mb-3">
                        <CheckCircle2 className="w-6 h-6 shrink-0" />
                        <span>Условия соответствуют Трудовому кодексу РФ</span>
                      </div>
                      <p className="text-sm sm:text-base text-[#1D1D1F]/85 leading-relaxed mb-4">
                        Для возраста <strong>{age} лет</strong> (
                        {period === 'holiday' ? 'период каникул' : 'учебное время'}) закон разрешает
                        работать до <strong>{analysis.maxShift} ч в день</strong> и до{' '}
                        <strong>{analysis.maxWeek} ч в неделю</strong>.
                      </p>
                      {age <= 15 && (
                        <button
                          type="button"
                          onClick={() => {
                            setDocType('consent');
                            navigateTo('documents');
                          }}
                          style={{ backgroundColor: primaryAccent }}
                          className="pp-btn inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer"
                        >
                          <span>Оформить согласие родителей</span>
                          <ArrowRight className="w-4 h-4 pp-arrow" />
                        </button>
                      )}
                    </div>
                  ) : (
                    <div
                      key={`calc-err-${analysis.violations.length}`}
                      className="pp-pop-bounce rounded-3xl p-6 sm:p-7 bg-[#FFF5F5] border border-[#FF3B30]/20"
                    >
                      <div className="flex items-center gap-2.5 text-[#D70015] font-semibold text-xl mb-3">
                        <AlertTriangle className="w-6 h-6 shrink-0" />
                        <span>Выявлено нарушений закона: {analysis.violations.length}</span>
                      </div>
                      <ul className="space-y-2.5 text-sm sm:text-base text-[#1D1D1F]/90 list-disc pl-5 mb-6">
                        {analysis.violations.map((v, i) => (
                          <li key={i} className="leading-relaxed">
                            {v}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => {
                          setDocType('internship');
                          navigateTo('documents');
                        }}
                        style={{ backgroundColor: primaryAccent }}
                        className="pp-btn inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer"
                      >
                        <span>Составить письменное требование</span>
                        <ArrowRight className="w-4 h-4 pp-arrow" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] mb-1">
                Справочная таблица предельного рабочего времени (ст. 92 и ст. 94 ТК РФ)
              </h3>
              <p className="text-sm text-[#6E6E73] mb-5">
                Обязательные федеральные лимиты для всех работодателей на территории РФ.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-black/[0.07]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F5F5F7] text-left text-[#1D1D1F]">
                      <th className="px-4 py-3 font-semibold border-b border-black/[0.07]">
                        Возраст
                      </th>
                      <th className="px-4 py-3 font-semibold border-b border-black/[0.07]">
                        В день (учеба)
                      </th>
                      <th className="px-4 py-3 font-semibold border-b border-black/[0.07]">
                        В неделю (учеба)
                      </th>
                      <th className="px-4 py-3 font-semibold border-b border-black/[0.07]">
                        В день (каникулы)
                      </th>
                      <th className="px-4 py-3 font-semibold border-b border-black/[0.07]">
                        В неделю (каникулы)
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/[0.06]">
                    <tr>
                      <td className="px-4 py-3 font-semibold">14 лет</td>
                      <td className="px-4 py-3 text-[#6E6E73]">2,5 часа</td>
                      <td className="px-4 py-3 text-[#6E6E73]">12 часов</td>
                      <td className="px-4 py-3 text-[#6E6E73]">4 часа</td>
                      <td className="px-4 py-3 text-[#6E6E73]">24 часа</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold">15 лет</td>
                      <td className="px-4 py-3 text-[#6E6E73]">2,5 часа</td>
                      <td className="px-4 py-3 text-[#6E6E73]">12 часов</td>
                      <td className="px-4 py-3 text-[#6E6E73]">5 часов</td>
                      <td className="px-4 py-3 text-[#6E6E73]">24 часа</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-semibold">16–17 лет</td>
                      <td className="px-4 py-3 text-[#6E6E73]">4 часа</td>
                      <td className="px-4 py-3 text-[#6E6E73]">17,5 часов</td>
                      <td className="px-4 py-3 text-[#6E6E73]">7 часов</td>
                      <td className="px-4 py-3 text-[#6E6E73]">35 часов</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
              Генератор заявлений
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] mb-1.5">
              Конструктор юридических документов
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73] mb-7">
              Заполните поля слева — готовый шаблон документа со ссылками на Трудовой кодекс РФ
              сформируется справа.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
1. Тип документа
                  </label>
                  <select
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                  >
                    <option value="consent">
                      Письменное согласие родителя на работу в 14–15 лет (ч. 3 ст. 63 ТК РФ)
                    </option>
                    <option value="internship">
                      Требование об оформлении договора и оплате стажировки (ст. 16, 67, 136 ТК РФ)
                    </option>
                    <option value="vacation">
                      Заявление на ежегодный отпуск 31 день в удобное время (ст. 267 ТК РФ)
                    </option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
2. Наименование организации (работодателя)
                  </label>
                  <input
                    type="text"
                    value={docEmployer}
                    onChange={(e) => setDocEmployer(e.target.value)}
                    placeholder="ПТУ №35 / ИП Спуркисян А.А."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
                    {docType === 'consent'
                      ? '3. ФИО родителя (законного представителя)'
                      : '3. Ваше ФИО (работника)'}
                  </label>
                  <input
                    type="text"
                    value={docPerson1}
                    onChange={(e) => setDocPerson1(e.target.value)}
                    placeholder={
                      docType === 'consent'
                        ? 'Клапонисян Аня Дмитриевна'
                        : 'Клапонисян Максим Денисович'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
                    {docType === 'consent'
                      ? '4. ФИО несовершеннолетнего и дата рождения'
                      : docType === 'internship'
                      ? '4. Количество отработанных смен / часов'
                      : '4. Желаемая дата начала отпуска'}
                  </label>
                  <input
                    type="text"
                    value={docPerson2}
                    onChange={(e) => setDocPerson2(e.target.value)}
                    placeholder={
                      docType === 'consent'
                        ? 'Клапонисян Максим Денисович, 12.04.2011 г.р.'
                        : docType === 'internship'
                        ? '4 смены по 4 часа (итого 16 часов)'
                        : 'с 01 июля 2026 года'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
5. Должность
                    </label>
                    <input
                      type="text"
                      value={docExtra1}
                      onChange={(e) => setDocExtra1(e.target.value)}
                      placeholder="курьер / бариста"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5 text-[#1D1D1F]">
6. Дата составления
                    </label>
                    <input
                      type="date"
                      value={docDate}
                      onChange={(e) => setDocDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="bg-[#F5F5F7] border border-black/[0.07] rounded-2xl p-6 sm:p-8 text-sm text-[#1D1D1F] leading-relaxed whitespace-pre-wrap min-h-[380px]">
                  {documentText}
                </div>

                <div className="flex flex-wrap gap-3 mt-5">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(documentText, 'Текст документа скопирован в буфер обмена')
                    }
                    style={{ backgroundColor: primaryAccent }}
                    className="pp-btn inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer shadow-sm"
                  >
                    <Copy className="w-4 h-4" />
                    <span>Скопировать текст</span>
                  </button>
                  <button
                    type="button"
                    onClick={downloadTxt}
                    className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-[#0071E3]" />
                    <span>Скачать (.txt)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#0071E3]" />
                    <span>Распечатать / PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'radar' && (
          <div className="space-y-6">
            <div className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-1">
                Гражданский кодекс РФ
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F] mb-1.5">
                Возрастной радар: права, финансы и ответственность
              </h2>
              <p className="text-sm sm:text-base text-[#6E6E73] mb-6">
                Выберите возрастной рубеж, чтобы сравнить новые права и юридическую ответственность.
              </p>

              <div className="inline-flex gap-1.5 bg-[#F5F5F7] p-1 rounded-full mb-6">
                {[14, 16, 18].map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => setSelectedAgeRadar(yr)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                      selectedAgeRadar === yr
                        ? 'bg-white text-[#1D1D1F] shadow-sm scale-[1.03]'
                        : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                    }`}
                  >
                    {yr} лет
                  </button>
                ))}
              </div>

              <div key={selectedAgeRadar} className="pp-scene-enter">
                <div className="mb-5 font-semibold text-lg sm:text-xl text-[#0071E3]">
                  {RADAR_DATA[selectedAgeRadar].title}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="pp-card-hover rounded-3xl p-6 bg-[#F2FBF5] border border-[#34C759]/20">
                    <h3 className="font-semibold text-base sm:text-lg text-[#1B873F] mb-3">
                      Новые права и финансовые возможности
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#1D1D1F]/90 list-disc pl-5">
                      {RADAR_DATA[selectedAgeRadar].rights.map((r, i) => (
                        <li key={i} className="leading-relaxed">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pp-card-hover rounded-3xl p-6 bg-[#F5F5F7] border border-black/[0.05]">
                    <h3 className="font-semibold text-base sm:text-lg text-[#1D1D1F] mb-3">
                      Обязанности и юридическая ответственность
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#6E6E73] list-disc pl-5">
                      {RADAR_DATA[selectedAgeRadar].liability.map((l, i) => (
                        <li key={i} className="leading-relaxed">
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={financeSectionRef}
              className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                  Симулятор финансовых сделок и банковских карт
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#6E6E73] mb-6">
                Проверьте, когда подросток вправе распоряжаться деньгами и картой самостоятельно.
              </p>

              <div className="max-w-2xl mb-6">
                <select
                  value={financeScenario}
                  onChange={(e) => setFinanceScenario(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-[#F5F5F7] focus:bg-white focus:outline-none focus:border-[#0071E3] focus:ring-2 focus:ring-[#0071E3]/25 transition-colors text-sm sm:text-base"
                >
                  <option value="card14">
1. Подросток в 14 лет открывает вклад в банке или молодежную карту
                  </option>
                  <option value="own_money">
2. Подросток в 15 лет покупает смартфон на деньги, заработанные летом
                  </option>
                  <option value="parent_money">
3. Подросток в 15 лет покупает ноутбук на крупную сумму, подаренную родителями
                  </option>
                  <option value="return_item">
4. Подросток возвращает некачественный товар в магазин без родителей
                  </option>
                  <option value="dropper">
5. Знакомый предлагает 3 000 ₽ за передачу реквизитов карты (дропперство)
                  </option>
                  <option value="emancipation">
6. Подросток в 16 лет официально работает и оформляет эмансипацию
                  </option>
                </select>
              </div>

              <div
                key={financeScenario}
                className={`pp-pop-bounce rounded-3xl p-6 sm:p-7 border ${
                  currentFinance.ok
                    ? 'bg-[#F2FBF5] border-[#34C759]/25'
                    : 'bg-[#FFF5F5] border-[#FF3B30]/20'
                }`}
              >
                <div
                  className={`flex items-center gap-2 font-semibold text-lg sm:text-xl mb-2 ${
                    currentFinance.ok ? 'text-[#1B873F]' : 'text-[#D70015]'
                  }`}
                >
                  {currentFinance.ok ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                  )}
                  <span>{currentFinance.title}</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#1D1D1F]/85">
                  {currentFinance.desc}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'traps' && (
          <div className="space-y-6">
            <EmployerTrapsCrowdHero
              onOpenClaim={() => {
                setDocType('internship');
                navigateTo('documents');
              }}
            />

            <div className="space-y-3.5">
              {EMPLOYER_TRAPS.map((trap, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveTrap(trap)}
                  className="pp-card-hover bg-white/95 rounded-2xl border border-black/[0.06] hover:border-[#0071E3]/40 p-5 sm:px-7 flex items-center justify-between gap-4 flex-wrap shadow-sm cursor-pointer group"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#FF3B30] mb-1">
                      Нарушение №{idx + 1} • {trap.law}
                    </div>
                    <h3 className="font-semibold text-base sm:text-lg text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                      {trap.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0071E3] bg-[#F5F5F7] group-hover:bg-[#0071E3] group-hover:text-white px-4 py-2 rounded-full transition-colors">
                    <span>Открыть разбор</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-6">
            <section className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="max-w-3xl mb-7">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0071E3] bg-[#0071E3]/[0.08] px-3 py-1 rounded-full mb-2.5">
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Проверенные государственные ресурсы</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] mb-2">
                  Полезные официальные источники
                </h1>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  Прямые ссылки на официальные порталы РФ, где можно сверить актуальные редакции
                  законов, получить бесплатную консультацию или подать официальное обращение.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {USEFUL_RESOURCES.map((res, idx) => (
                  <a
                    key={idx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pp-card-hover group rounded-3xl bg-[#F5F5F7]/90 border border-black/[0.06] hover:border-[#0071E3]/40 p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[11px] font-semibold text-[#0071E3] bg-[#0071E3]/[0.09] px-2.5 py-1 rounded-full">
                          {res.category}
                        </span>
                        <span className="w-8 h-8 rounded-full bg-white text-[#6E6E73] group-hover:bg-[#0071E3] group-hover:text-white flex items-center justify-center shadow-sm transition-colors shrink-0">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <h2 className="text-base sm:text-lg font-semibold tracking-tight text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug mb-1.5">
                        {res.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">{res.desc}</p>
                    </div>

                    <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs font-semibold text-[#0071E3]">
                      <span className="truncate">{res.domain}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </a>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6">
            <section className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0071E3] bg-[#0071E3]/[0.08] px-3.5 py-1.5 rounded-full">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Защита информации и приватность</span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#6E6E73] bg-[#F5F5F7] px-3.5 py-1.5 rounded-full">
                  Дата последнего обновления: 14 ноября 2026 года
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#1D1D1F] leading-tight mb-2">
                ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ
              </h1>
              <p className="text-base sm:text-lg font-medium text-[#6E6E73] mb-6">
                сайта «ПравоПодростка 14–17»
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="rounded-2xl bg-[#F5F5F7] p-4 flex items-start gap-3">
                  <Lock className="w-5 h-5 text-[#0071E3] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <div className="font-semibold text-[#1D1D1F]">Без регистрации</div>
                    <div className="text-[#6E6E73] mt-0.5">
                      Не запрашиваем ФИО, телефон или паспорт
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-4 flex items-start gap-3">
                  <Smartphone className="w-5 h-5 text-[#0071E3] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <div className="font-semibold text-[#1D1D1F]">Локальная работа</div>
                    <div className="text-[#6E6E73] mt-0.5">
                      Расчеты и документы создаются в браузере
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F5F5F7] p-4 flex items-start gap-3">
                  <Shield className="w-5 h-5 text-[#0071E3] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <div className="font-semibold text-[#1D1D1F]">Без рекламных трекеров</div>
                    <div className="text-[#6E6E73] mt-0.5">
                      Не передаем сведения третьим лицам
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              {PRIVACY_SECTIONS.map((sec) => (
                <article
                  key={sec.num}
                  className="bg-white/95 rounded-2xl border border-black/[0.06] p-6 sm:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex items-center gap-3 mb-3.5">
                    <span className="w-8 h-8 rounded-full bg-[#0071E3]/10 text-[#0071E3] font-semibold text-sm flex items-center justify-center shrink-0">
                      {sec.num}
                    </span>
                    <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-[#1D1D1F]">
                      {sec.num}. {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base text-[#1D1D1F]/85 leading-relaxed pl-0 sm:pl-11">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                    {sec.bullets && (
                      <ul className="space-y-2 my-3 pl-5 list-disc text-[#1D1D1F]/90">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    )}
                    {sec.afterParagraphs &&
                      sec.afterParagraphs.map((ap, apIdx) => <p key={apIdx}>{ap}</p>)}

                    {sec.hasClearStorageAction && (
                      <div className="pt-2 flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={clearLocalStorageData}
                          className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-xs sm:text-sm font-medium px-4 py-2 rounded-full cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5 text-[#0071E3]" />
                          <span>Очистить сохранённые отметки чек-листа</span>
                        </button>
                        {privacyAccepted ? (
                          <button
                            type="button"
                            onClick={handleRevokePrivacy}
                            className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-xs sm:text-sm font-medium px-4 py-2 rounded-full cursor-pointer"
                          >
                            <Lock className="w-3.5 h-3.5 text-[#0071E3]" />
                            <span>Сбросить отметку согласия с Политикой</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleAcceptPrivacy}
                            style={{ backgroundColor: primaryAccent }}
                            className="pp-btn inline-flex items-center gap-2 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Принять условия Политики</span>
                          </button>
                        )}
                      </div>
                    )}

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

            <section className="bg-white/95 rounded-2xl border border-[#0071E3]/20 p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.04)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-base font-medium text-[#1D1D1F] leading-relaxed">
                Используя Сайт «ПравоПодростка 14–17», пользователь подтверждает, что ознакомился с
                настоящей Политикой конфиденциальности.
              </p>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="pp-btn inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-sm font-medium px-4 py-2.5 rounded-full cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#0071E3]" />
                  <span>Печать / PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('overview')}
                  style={{ backgroundColor: primaryAccent }}
                  className="pp-btn inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>На главную</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === '404' && (
          <div className="space-y-10 py-4 sm:py-8">
            <section className="text-center">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0071E3] bg-white/90 border border-black/[0.07] px-4 py-1.5 rounded-full mb-3">
                <span>Ошибка 404</span>
                <span className="opacity-30">•</span>
                <span>Статья не найдена</span>
              </div>
              <div className="max-w-4xl mx-auto">
                <TechText text="404" fontSize={156} theme={theme} />
              </div>
              <div className="max-w-xl mx-auto mt-1">
                <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#1D1D1F] mb-4">
                  Такой статьи в законе нет.
                </h1>
                <p className="text-[#6E6E73] text-base sm:text-xl mb-3">
                  Похоже, эта страница не существует. Вернитесь на главную или проверьте вакансию в
                  калькуляторе.
                </p>
                <p className="text-xs sm:text-sm text-[#0071E3] font-medium mb-8">
                  Зато есть правило 34-й статьи... ой, то есть 63-й статьи Трудового кодекса РФ!
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo('overview')}
                  style={{ backgroundColor: primaryAccent }}
                  className="pp-btn inline-flex items-center gap-2 text-white font-medium px-7 py-3.5 rounded-full text-base shadow-sm cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Вернуться на главную</span>
                </button>
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  id: 'calculator',
                  icon: Calculator,
                  title: 'Калькулятор ТК РФ',
                  desc: 'Проверка часов смены и испытательного срока'
                },
                {
                  id: 'documents',
                  icon: FileText,
                  title: 'Конструктор бланков',
                  desc: 'Согласие родителей и заявление на оплату'
                },
                {
                  id: 'radar',
                  icon: Scale,
                  title: 'Шкала 14 / 16 / 18',
                  desc: 'Права, банковские карты и сделки по ГК РФ'
                },
                {
                  id: 'traps',
                  icon: AlertTriangle,
                  title: 'Ловушки при найме',
                  desc: 'Готовые ответы на незаконные штрафы'
                }
              ].map((card) => {
                const CardIcon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => navigateTo(card.id)}
                    className="text-left bg-white/95 rounded-3xl border border-black/[0.06] hover:border-[#0071E3]/40 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all cursor-pointer group"
                  >
                    <div className="w-9 h-9 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center mb-3 group-hover:bg-[#0071E3] group-hover:text-white transition-colors">
                      <CardIcon className="w-4 h-4" />
                    </div>
                    <div className="font-semibold text-base text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
                      {card.title}
                    </div>
                    <div className="text-xs sm:text-sm text-[#6E6E73] mt-1">{card.desc}</div>
                  </button>
                );
              })}
            </section>
          </div>
        )}
      </main>

      {pendingConsentAction && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setPendingConsentAction(null);
          }}
          className="pp-modal-backdrop fixed inset-0 bg-black/40 backdrop-blur-md z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Политика конфиденциальности"
        >
          <div className="pp-modal-panel bg-white rounded-2xl border border-black/[0.08] max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] bg-[#0071E3]/[0.09] px-3 py-1 rounded-full mb-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Перед началом работы</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F]">
                  Политика конфиденциальности
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPendingConsentAction(null)}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-black/10 flex items-center justify-center text-[#1D1D1F] cursor-pointer shrink-0"
                aria-label="Закрыть окно"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#6E6E73] leading-relaxed">
              Чтобы воспользоваться калькулятором, конструктором документов и другими инструментами
              сайта «ПравоПодростка 14–17», ознакомьтесь с основными условиями:
            </p>

            <div className="bg-[#F5F5F7] rounded-2xl p-4 space-y-2.5 text-xs sm:text-sm text-[#1D1D1F]/90">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                <span>
                  Сайт не требует регистрации и <strong>не отправляет</strong> введённые данные на
                  сторонние серверы — все расчёты и документы формируются локально в браузере.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                <span>
                  Мы рекомендуем не вводить серию и номер паспорта в онлайн-формы и использовать
                  условные данные при заполнении образцов.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0071E3] shrink-0 mt-0.5" />
                <span>
                  Прогресс чек-листа и выбранная тема сохраняются только в локальном хранилище
                  вашего браузера (localStorage).
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setPendingConsentAction(null);
                  performNavigation('privacy');
                }}
                className="text-xs sm:text-sm font-semibold text-[#0071E3] hover:underline cursor-pointer"
              >
                Читать полный текст Политики
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPendingConsentAction(null)}
                  className="pp-btn bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full cursor-pointer"
                >
                  Отмена
                </button>
                <button
                  type="button"
                  onClick={handleAcceptPrivacy}
                  style={{ backgroundColor: primaryAccent }}
                  className="pp-btn inline-flex items-center gap-1.5 text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer shadow-sm"
                >
                  <Check className="w-4 h-4" />
                  <span>Принимаю и продолжить</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTrap && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTrap(null);
          }}
          className="pp-modal-backdrop fixed inset-0 bg-black/35 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <div className="pp-modal-panel bg-white rounded-2xl border border-black/[0.08] max-w-2xl w-full p-6 sm:p-9 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="text-xs font-semibold text-[#0071E3]">
                  Правовая основа: {activeTrap.law}
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1D1D1F] mt-1">
                  {activeTrap.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTrap(null)}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-black/10 flex items-center justify-center text-[#1D1D1F] cursor-pointer shrink-0"
                aria-label="Закрыть окно"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-[#F5F5F7] p-4 sm:p-5 rounded-2xl text-sm sm:text-base text-[#1D1D1F]/90 leading-relaxed mb-5">
              {activeTrap.explain}
            </div>

            <h3 className="font-semibold text-xs uppercase tracking-wider text-[#6E6E73] mb-2">
              Что ответить работодателю (готовая формулировка):
            </h3>
            <div className="bg-[#F2FBF5] border border-[#34C759]/25 p-4 sm:p-5 rounded-2xl text-sm sm:text-base text-[#1D1D1F] leading-relaxed mb-6">
              {activeTrap.reply}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => copyText(activeTrap.reply, 'Формулировка ответа скопирована')}
                style={{ backgroundColor: primaryAccent }}
                className="inline-flex items-center gap-2 text-white text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span>Скопировать ответ</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTrap(null);
                  setDocType('internship');
                  navigateTo('documents');
                }}
                className="inline-flex items-center gap-2 bg-[#F5F5F7] hover:bg-black/[0.08] text-[#1D1D1F] text-sm font-medium px-5 py-2.5 rounded-full cursor-pointer transition-colors"
              >
                <FileText className="w-4 h-4 text-[#0071E3]" />
                <span>Перейти в конструктор претензий</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-2.5">
        {showThemeMenu && (
          <div className="pp-popover-in w-56 bg-white/95 backdrop-blur-2xl rounded-3xl border border-black/[0.08] shadow-2xl p-2.5 space-y-1">
            <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
              Выбор темы
            </div>
            {[
              { id: 'light', label: 'Светлая', icon: Sun },
              { id: 'dark', label: 'Тёмная', icon: Moon },
              { id: 'colorblind', label: 'Для дальтоников', icon: Eye }
            ].map((item) => {
              const TIcon = item.icon;
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTheme(item.id);
                    setShowThemeMenu(false);
                  }}
                  style={active ? { backgroundColor: primaryAccent } : undefined}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-2xl text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                    active
                      ? 'text-white'
                      : 'text-[#1D1D1F] hover:bg-black/[0.05]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <TIcon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </span>
                  {active && <Check className="w-4 h-4" />}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowThemeMenu((v) => !v);
            setShowChangelog(false);
          }}
          className="pp-btn inline-flex items-center gap-2 bg-white/95 backdrop-blur-xl border border-black/[0.08] text-[#1D1D1F] hover:border-[#0071E3]/40 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg cursor-pointer"
        >
          <Palette className="w-4 h-4 text-[#0071E3]" />
          <span>Темы</span>
        </button>
      </div>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showChangelog && (
          <div className="pp-popover-in w-[310px] sm:w-[360px] bg-white/95 backdrop-blur-2xl rounded-3xl border border-black/[0.08] shadow-2xl p-5 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-black/[0.07]">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#0071E3]" />
                <span className="font-semibold text-sm text-[#1D1D1F]">
                  Что нового с запуска сайта
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowChangelog(false)}
                className="w-7 h-7 rounded-full bg-[#F5F5F7] hover:bg-black/10 flex items-center justify-center text-[#1D1D1F] cursor-pointer"
                aria-label="Закрыть обновления"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3.5">
              {CHANGELOG_ITEMS.map((item, idx) => (
                <div key={idx} className="text-xs sm:text-sm">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[11px] font-semibold text-[#0071E3] bg-[#0071E3]/[0.09] px-2 py-0.5 rounded-full">
                      {item.date}
                    </span>
                  </div>
                  <div className="font-semibold text-[#1D1D1F] mt-1">{item.title}</div>
                  <div className="text-xs text-[#6E6E73] leading-relaxed mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setShowChangelog((v) => !v);
            setShowThemeMenu(false);
          }}
          className="pp-btn inline-flex items-center gap-2 bg-white/95 backdrop-blur-xl border border-black/[0.08] text-[#1D1D1F] hover:border-[#0071E3]/40 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-lg cursor-pointer"
        >
          <Bell className="w-4 h-4 text-[#0071E3]" />
          <span>Что нового</span>
        </button>
      </div>

      {toastMessage && (
        <div className="pp-toast-in fixed bottom-20 right-5 z-50 bg-[#1D1D1F]/95 backdrop-blur-md text-white px-5 py-3 rounded-full shadow-xl flex items-center gap-2 text-sm font-medium">
          <Check className="w-4 h-4 text-[#38BDF8]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {secretLogs.length > 0 && (
        <div className="fixed bottom-20 left-5 z-50 flex flex-col gap-2.5 max-w-[300px] sm:max-w-[330px]">
          {secretLogs.map((item) => (
            <div
              key={item.id}
              className="pp-toast-in bg-white/95 backdrop-blur-2xl border border-[#0071E3]/25 rounded-2xl px-4 py-3 shadow-[0_12px_28px_-10px_rgba(0,113,227,0.28)] flex items-start gap-3 transition-all"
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
                {NAV_ITEMS.map((item) => (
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
