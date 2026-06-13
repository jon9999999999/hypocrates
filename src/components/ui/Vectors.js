import React from 'react';

// Common filters, gradients, and custom keyframe animations for 3D motion design
const VectorEffects = () => (
  <defs>
    <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="5" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
    <filter id="shadow-3d" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="2" dy="5" stdDeviation="4" floodColor="#040707" floodOpacity="0.18" />
    </filter>
    <linearGradient id="dentalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="dermGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="plasticGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="entGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="nutritionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="physioGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="eyeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#ffffff" />
      <stop offset="30%" stopColor="#e0f5f3" />
      <stop offset="70%" stopColor="#07a996" />
      <stop offset="100%" stopColor="#035e53" />
    </linearGradient>
    <linearGradient id="pillar1" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stopColor="#99f6e4" />
      <stop offset="100%" stopColor="#0f766e" />
    </linearGradient>
    <linearGradient id="pillar2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#fda4af" />
      <stop offset="100%" stopColor="#be123c" />
    </linearGradient>
    <linearGradient id="pillar3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#c7d2fe" />
      <stop offset="100%" stopColor="#4338ca" />
    </linearGradient>

    <style dangerouslySetInnerHTML={{
      __html: `
      /* --- 3D MOTION DESIGN KEYFRAMES --- */
      
      .anim-float {
        animation: floatVector 4s infinite ease-in-out;
        transform-origin: center;
      }
      
      .anim-pulse {
        animation: pulseVector 2.5s infinite ease-in-out;
        transform-origin: center;
      }
      
      .anim-scan {
        animation: scanVector 3s infinite linear;
      }
      
      .anim-rotate-cw {
        animation: rotateCw 15s infinite linear;
        transform-origin: 32px 32px;
      }

      .anim-rotate-ccw {
        animation: rotateCcw 10s infinite linear;
        transform-origin: 32px 32px;
      }
      
      .anim-soundwave {
        animation: soundwave 1.8s infinite ease-in-out;
        transform-origin: 20px 26px;
      }
      
      .anim-soundwave-outer {
        animation: soundwaveOuter 1.8s infinite ease-in-out;
        transform-origin: 20px 26px;
      }

      .anim-sway {
        animation: swayVector 4s infinite ease-in-out;
        transform-origin: 32px 58px;
      }

      .anim-heartbeat {
        animation: heartbeat 2s infinite ease-in-out;
        transform-origin: 32px 30px;
      }

      .anim-node-glow {
        animation: nodeGlow 3s infinite ease-in-out;
      }

      @keyframes floatVector {
        0% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-5px) rotate(1.5deg); }
        100% { transform: translateY(0px) rotate(0deg); }
      }

      @keyframes pulseVector {
        0% { transform: scale(1); opacity: 0.8; }
        50% { transform: scale(1.08); opacity: 1; filter: drop-shadow(0 0 4px rgba(7, 169, 150, 0.4)); }
        100% { transform: scale(1); opacity: 0.8; }
      }

      @keyframes scanVector {
        0% { transform: translateY(-12px); opacity: 0.3; }
        50% { transform: translateY(14px); opacity: 1; }
        100% { transform: translateY(-12px); opacity: 0.3; }
      }

      @keyframes rotateCw {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }

      @keyframes rotateCcw {
        0% { transform: rotate(360deg); }
        100% { transform: rotate(0deg); }
      }

      @keyframes soundwave {
        0% { transform: scale(0.9); opacity: 0.3; }
        50% { transform: scale(1.05); opacity: 1; }
        100% { transform: scale(0.9); opacity: 0.3; }
      }

      @keyframes soundwaveOuter {
        0% { transform: scale(0.85); opacity: 0.1; }
        50% { transform: scale(1.1); opacity: 0.7; }
        100% { transform: scale(0.85); opacity: 0.1; }
      }

      @keyframes swayVector {
        0% { transform: rotate(-3deg); }
        50% { transform: rotate(3deg); }
        100% { transform: rotate(-3deg); }
      }

      @keyframes heartbeat {
        0% { transform: scale(1); }
        14% { transform: scale(1.08); }
        28% { transform: scale(1.02); }
        42% { transform: scale(1.12); }
        70% { transform: scale(1); }
        100% { transform: scale(1); }
      }

      @keyframes nodeGlow {
        0% { opacity: 0.5; filter: drop-shadow(0 0 1px #ffffff); }
        50% { opacity: 1; filter: drop-shadow(0 0 6px #99f6e4); }
        100% { opacity: 0.5; filter: drop-shadow(0 0 1px #ffffff); }
      }
    ` }} />
  </defs>
);

export const DentalIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* 3D tooth core with gradient reflection */}
      <path
        d="M32 6C23 6 18 10 18 19C18 25 21 28 21 34C21 44 19 50 23 55C26 59 30 58 32 50C34 58 38 59 41 55C45 50 43 44 43 34C43 28 46 25 46 19C46 10 41 6 32 6Z"
        fill="url(#dentalGrad)"
      />
      {/* Specular light glare line */}
      <path
        d="M26 10C29 10 32 12 32 15M38 10C35 10 32 12 32 15"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="32" cy="15" r="2" fill="#ffffff" opacity="0.9" />
      <path
        d="M41 18C43 24 41 34 41 37C41 43 42 47 39 51"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
    </g>
  </svg>
);

export const DermatologyIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Face profile with skin gradient */}
      <path
        d="M16 48C16 48 18 36 24 30C28 26 31 28 32 20C33 12 28 8 36 8C44 8 46 14 46 22C46 32 38 42 38 48C38 52 42 54 44 56H20C17 56 16 52 16 48Z"
        fill="url(#dermGrad)"
        opacity="0.95"
      />
    </g>
    {/* Animated horizontal scanning grid line */}
    <g className="anim-scan">
      <path
        d="M10 24H54"
        stroke="#07a996"
        strokeWidth="2.5"
        strokeLinecap="round"
        filter="url(#glow)"
      />
    </g>
    {/* Sparkling nodes that pulse in scale */}
    <g className="anim-pulse">
      <circle cx="28" cy="22" r="3.5" fill="#ffffff" filter="url(#glow)" />
      <circle cx="38" cy="32" r="3" fill="#07a996" />
      <path d="M46 14L48 18L52 20L48 22L46 26L44 22L40 20L44 18L46 14Z" fill="#ffffff" />
    </g>
  </svg>
);

export const PlasticSurgeryIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    {/* Shield structure */}
    <circle cx="32" cy="32" r="24" fill="url(#plasticGrad)" />

    {/* Rotating targeting rings */}
    <circle className="anim-rotate-cw" cx="32" cy="32" r="18" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="6 6" opacity="0.8" />
    <path className="anim-rotate-ccw" d="M32 20L42 26V37L32 43L22 37V26L32 20Z" stroke="#ffffff" strokeWidth="2" strokeLinejoin="round" opacity="0.8" />

    {/* Central target guide line */}
    <line x1="32" y1="8" x2="32" y2="56" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />
    <line x1="8" y1="32" x2="56" y2="32" stroke="#ffffff" strokeWidth="1.5" opacity="0.5" />

    {/* Glowing central target core */}
    <circle className="anim-pulse" cx="32" cy="32" r="6" fill="#ffffff" filter="url(#glow)" />
  </svg>
);

export const EntIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Ear structure path */}
      <path
        d="M20 44C20 44 14 36 14 26C14 14 24 10 32 10C40 10 46 16 46 24C46 32 40 34 40 38C40 42 43 45 42 49C41 53 36 55 32 54C26 53 25 48 28 45C31 42 34 42 34 36C34 32 28 32 28 26C28 20 36 20 36 24"
        stroke="url(#entGrad)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    {/* Soundwaves radiating in with ripple animation */}
    <path className="anim-soundwave" d="M46 16C50 20 52 26 52 32C52 38 50 44 46 48" stroke="#07a996" strokeWidth="3.5" strokeLinecap="round" filter="url(#glow)" />
    <path className="anim-soundwave-outer" d="M52 10C58 16 60 24 60 32C60 40 58 48 52 54" stroke="#07a996" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
  </svg>
);

export const NutritionIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    {/* Organic leaf sways back and forth */}
    <g className="anim-sway">
      <path
        d="M32 6C32 6 14 16 14 34C14 46 24 54 32 58C40 54 50 46 50 34C50 16 32 6 32 6Z"
        fill="url(#nutritionGrad)"
      />
      <path
        d="M32 58V12M32 46L42 38M32 36L44 30M32 26L40 20M32 46L22 38M32 36L20 30M32 26L24 20"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>
    {/* Glowing core nutrients pulsing */}
    <circle className="anim-pulse" cx="32" cy="34" r="5" fill="#ffffff" filter="url(#glow)" />
  </svg>
);

export const PhysiotherapyIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Outer mechanical gear rotates */}
      <circle className="anim-rotate-cw" cx="32" cy="32" r="16" stroke="url(#physioGrad)" strokeWidth="6" strokeDasharray="60 20" />
      <circle className="anim-rotate-ccw" cx="32" cy="32" r="22" stroke="url(#physioGrad)" strokeWidth="1.5" strokeDasharray="4 8" opacity="0.6" />

      {/* Joint articulation moves with float */}
      <line x1="32" y1="32" x2="48" y2="16" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
      <line x1="32" y1="32" x2="32" y2="52" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />

      <circle cx="32" cy="32" r="5" fill="#07a996" />
      <circle className="anim-pulse" cx="48" cy="16" r="5" fill="#ffffff" filter="url(#glow)" />
    </g>
  </svg>
);

export const EyeIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Optical retina backdrop */}
      <path
        d="M10 32C10 32 20 16 32 16C44 16 54 32 54 32C54 32 44 48 32 48C20 48 10 32 10 32Z"
        fill="url(#eyeGrad)"
        opacity="0.85"
      />
      {/* Pulsing aperture iris */}
      <circle className="anim-pulse" cx="32" cy="32" r="12" stroke="#07a996" strokeWidth="3.5" filter="url(#glow)" />
      <circle cx="32" cy="32" r="6" fill="#040707" />

      {/* Glass glossy highlights */}
      <path d="M26 26C28 23 33 22 36 24" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
      <circle cx="28" cy="28" r="1.5" fill="#ffffff" />
    </g>
  </svg>
);

// Pillars SVGs
export const ManagementIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    {/* Floating Isometric Column Grid */}
    <g className="anim-float">
      <path d="M32 8L50 17V38L32 48L14 38V17L32 8Z" fill="url(#pillar1)" opacity="0.95" />
      <path d="M32 8L50 17L32 26L14 17L32 8Z" fill="#ffffff" opacity="0.45" />
      <path d="M32 26V48M14 17L32 26L50 17" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />

      {/* Floating glass element inside isometric space */}
      <g className="anim-pulse">
        <rect x="24" y="22" width="16" height="12" rx="2" fill="#ffffff" opacity="0.85" transform="rotate(-15 32 28)" filter="url(#glow)" />
      </g>
    </g>
  </svg>
);

export const PatientIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* 3D Isometric Base Box for Patient Platform */}
      <path d="M32 16L50 25V42L32 52L14 42V25L32 16Z" fill="url(#pillar2)" opacity="0.95" />
      <path d="M32 16L50 25L32 34L14 25L32 16Z" fill="#ffffff" opacity="0.45" />
      <path d="M32 34V52M14 25L32 34L50 25" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />

      {/* 3D Heart Symbol floating above the box */}
      <g className="anim-heartbeat">
        <path d="M32 20C32 20 25 15 25 10C25 6.8 27.2 5 30 5C31.5 5 32.8 5.8 32 6.8C31.2 5.8 32.5 5 34 5C36.8 5 39 6.8 39 10C39 15 32 20 32 20Z" fill="#ffffff" filter="url(#glow)" opacity="0.9" />
      </g>
    </g>
  </svg>
);

export const AIAssistantIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* 3D Isometric Base Box for AI */}
      <path d="M32 16L50 25V42L32 52L14 42V25L32 16Z" fill="url(#pillar3)" opacity="0.95" />
      <path d="M32 16L50 25L32 34L14 25L32 16Z" fill="#ffffff" opacity="0.45" />
      <path d="M32 34V52M14 25L32 34L50 25" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />

      {/* Holographic AI sphere/nodes floating above the box */}
      <g className="anim-pulse" style={{ transform: 'translateY(-10px)' }}>
        <circle cx="32" cy="18" r="6" fill="#99f6e4" filter="url(#glow)" opacity="0.9" />
        <circle cx="20" cy="14" r="2.5" fill="#ffffff" opacity="0.8" />
        <circle cx="44" cy="14" r="2.5" fill="#ffffff" opacity="0.8" />
        <line x1="20" y1="14" x2="32" y2="18" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
        <line x1="44" y1="14" x2="32" y2="18" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
      </g>
    </g>
  </svg>
);

// Platform Engine Icons
export const ClinicalAIIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Stylized brain structure using bezier curves */}
      <path d="M32 12C20 12 16 18 16 26C16 34 22 36 22 40C22 44 18 46 22 50C26 54 30 52 32 46C34 52 38 54 42 50C46 46 42 44 42 40C42 36 48 34 48 26C48 18 44 12 32 12Z" fill="url(#pillar3)" opacity="0.9" />
      {/* Medical cross outline in center */}
      <path d="M32 20V32M26 26H38" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.9" />
    </g>
    <g className="anim-pulse">
      <circle cx="32" cy="26" r="8" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
    </g>
  </svg>
);

export const ReceptionistAIIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Rounded chat bubble */}
      <rect x="14" y="14" width="36" height="28" rx="8" fill="url(#pillar2)" opacity="0.95" />
      <path d="M22 42L16 48V42H22Z" fill="url(#pillar2)" opacity="0.95" />
      {/* Chat text lines */}
      <line x1="22" y1="22" x2="42" y2="22" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
      <line x1="22" y1="28" x2="36" y2="28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
      <line x1="22" y1="34" x2="30" y2="34" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
    </g>
    <g className="anim-pulse">
      {/* Small glowing reception signal indicator */}
      <circle cx="44" cy="18" r="3" fill="#ffffff" filter="url(#glow)" />
    </g>
  </svg>
);

export const OperationsAIIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Gear rotating */}
      <circle className="anim-rotate-cw" cx="32" cy="32" r="14" stroke="url(#pillar1)" strokeWidth="5" strokeDasharray="40 10" />
      <circle cx="32" cy="32" r="8" fill="none" stroke="#ffffff" strokeWidth="3" />
      {/* Connecting system dots */}
      <circle cx="16" cy="16" r="4" fill="url(#pillar1)" />
      <circle cx="48" cy="16" r="4" fill="url(#pillar1)" />
      <line x1="16" y1="16" x2="32" y2="32" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
      <line x1="48" y1="16" x2="32" y2="32" stroke="#ffffff" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.7" />
    </g>
  </svg>
);

export const BillingClaimsAIIcon = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" filter="url(#shadow-3d)">
    <VectorEffects />
    <g className="anim-float">
      {/* Shield base */}
      <path d="M32 10L48 16V34C48 44 32 52 32 52C32 52 16 44 16 34V16L32 10Z" fill="url(#pillar1)" opacity="0.95" />
      {/* Premium checkmark */}
      <path d="M24 30L30 36L40 24" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <g className="anim-pulse">
      {/* Sparkle node in the corner */}
      <circle cx="40" cy="18" r="3.5" fill="#ffffff" filter="url(#glow)" />
    </g>
  </svg>
);
