import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Shield,
  Calculator,
  FileText,
  Scale,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  ArrowUp,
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
  Eye,
  BookOpen,
  Share2,
  Plus,
  Send
} from 'lucide-react';

const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&family=Instrument+Serif:ital@0;1&display=swap');

  html {
    font-size: 15.5px;
    -webkit-text-size-adjust: 100%;
    scroll-behavior: smooth;
  }
  @media (min-width: 1024px) {
    html {
      font-size: 16px;
    }
  }
  @media (min-width: 1440px) {
    html {
      font-size: 16.5px;
    }
  }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  .pp-display {
    font-family: 'Space Grotesk', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .pp-cap {
    font-family: 'Instrument Serif', Georgia, 'Times New Roman', serif;
    font-style: italic;
    font-weight: 400;
    line-height: 0.85;
  }
  .pp-mono {
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }

  .pp-no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .pp-no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .pp-rails {
    pointer-events: none;
    position: fixed;
    inset: 0;
    z-index: 1;
    display: flex;
    justify-content: center;
  }
  .pp-rails__inner {
    width: 100%;
    max-width: 1240px;
    height: 100%;
    border-left: 1px solid rgba(29, 29, 31, 0.06);
    border-right: 1px solid rgba(29, 29, 31, 0.06);
  }
  .pp-app[data-theme="dark"] .pp-rails__inner {
    border-color: rgba(255, 255, 255, 0.06);
  }

  .pp-dual-btn {
    position: relative;
    overflow: hidden;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    transition: background-color 0.22s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.24s ease;
  }
  .pp-dual-btn:active {
    transform: scale(0.97);
  }
  .pp-dual-btn .arr-l {
    display: inline-flex;
    transform: translateX(-18px);
    opacity: 0;
    width: 0;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease, width 0.28s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .pp-dual-btn .arr-r {
    display: inline-flex;
    transform: translateX(0);
    opacity: 1;
    transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
  }
  .pp-dual-btn:hover .arr-l {
    transform: translateX(0);
    opacity: 1;
    width: 14px;
  }
  .pp-dual-btn:hover .arr-r {
    transform: translateX(14px);
    opacity: 0;
  }

  .pp-warrior-cta {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    width: 100%;
    padding: 22px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.14);
    text-align: left;
    transition: border-color 0.25s ease, color 0.25s ease;
  }
  .pp-warrior-cta:first-child {
    border-top: 1px solid rgba(255, 255, 255, 0.14);
  }
  .pp-warrior-cta:hover {
    border-color: rgba(56, 189, 248, 0.55);
  }
  .pp-warrior-cta .w-arrow-in {
    transform: translateX(-24px);
    opacity: 0;
    width: 0;
    overflow: hidden;
    transition:
      transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.32s ease,
      width 0.32s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .pp-warrior-cta:hover .w-arrow-in {
    transform: translateX(0);
    opacity: 1;
    width: 34px;
  }
  .pp-warrior-cta .w-arrow-out {
    transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
  }
  .pp-warrior-cta:hover .w-arrow-out {
    transform: translateX(10px);
    opacity: 0.35;
  }

  .pp-marquee-track {
    display: flex;
    gap: 6px;
    width: max-content;
    animation: ppMarquee 18s linear infinite;
  }
  .pp-marquee-track--rev {
    animation-direction: reverse;
    animation-duration: 22s;
  }
  @keyframes ppMarquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  .pp-ai-glow {
    position: relative;
  }
  .pp-ai-glow::before {
    content: "";
    position: absolute;
    inset: -1.5px;
    border-radius: 999px;
    background: linear-gradient(90deg, rgba(0, 113, 227, 0.15), rgba(56, 189, 248, 0.55), rgba(0, 113, 227, 0.2));
    opacity: 0;
    transition: opacity 0.28s ease;
    pointer-events: none;
    z-index: 0;
  }
  .pp-ai-glow:focus-within::before {
    opacity: 1;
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
  .pp-drawer-in {
    animation: ppDrawerSlide 0.28s cubic-bezier(0.22, 1, 0.36, 1) both;
  }
  .pp-popover-in {
    transform-origin: bottom center;
    animation: ppPopoverIn 0.22s cubic-bezier(0.22, 1.3, 0.36, 1) both;
  }
  .pp-megamenu-in {
    transform-origin: top center;
    animation: ppMegaIn 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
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
  @keyframes ppDrawerSlide {
    from {
      opacity: 0;
      transform: translateX(32px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  @keyframes ppMegaIn {
    from {
      opacity: 0;
      transform: translateY(-8px) scale(0.985);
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
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
