'use client'

import React from 'react'

export function HangingSign() {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center animate-wind-sway">
      <style>{`
        @keyframes wind-sway {
          0% { transform: rotate(1deg); }
          50% { transform: rotate(-1deg); }
          100% { transform: rotate(1deg); }
        }
        .animate-wind-sway {
          animation: wind-sway 6s ease-in-out infinite;
          transform-origin: top center;
        }
      `}</style>

      <div className="pointer-events-auto relative drop-shadow-[0_25px_25px_rgba(0,0,0,0.7)]">
        <svg
          viewBox="0 0 800 470"
          className="w-[450px] sm:w-[550px] md:w-[650px] h-auto"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Wood Grain Texture */}
            <filter id="wood-texture" x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="0.05 0.15" numOctaves="4" result="noise" />
              <feColorMatrix type="matrix" values="1 0 0 0 0.25   0 1 0 0 0.12   0 0 1 0 0.05   0 0 0 1 0" in="noise" result="coloredNoise" />
              <feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="texture" />
              <feBlend mode="multiply" in="texture" in2="SourceGraphic" />
            </filter>

            {/* Metallic Gradients for Thin Chain & Eyebolts */}
            <linearGradient id="metal-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#444" />
              <stop offset="30%" stopColor="#bbb" />
              <stop offset="50%" stopColor="#fff" />
              <stop offset="70%" stopColor="#999" />
              <stop offset="100%" stopColor="#222" />
            </linearGradient>

            <linearGradient id="metal-vgrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#666" />
              <stop offset="50%" stopColor="#ddd" />
              <stop offset="100%" stopColor="#333" />
            </linearGradient>

            <filter id="text-glow">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.6" />
            </filter>

            <filter id="chain-shadow">
              <feDropShadow dx="2" dy="3" stdDeviation="1.5" floodColor="#000" floodOpacity="0.5" />
            </filter>

            {/* Jagged Wood Path based on Picture 2 - shifted vertically down by 110px */}
            <path id="board-shape" d="M 180, 310 
              Q 120, 315 80, 340
              Q 40, 360 40, 375
              Q 50, 390 100, 380
              Q 150, 370 200, 395
              Q 260, 415 340, 405
              Q 420, 395 500, 410
              Q 580, 425 640, 400
              Q 690, 380 740, 395
              Q 770, 405 775, 375
              Q 780, 345 730, 340
              Q 670, 335 600, 325
              Q 520, 315 400, 320
              Q 280, 325 180, 310 Z"
            />
          </defs>

          {/* THIN REALISTIC CHAINS (Connecting seamlessly down into board eyebolts at y=315) */}
          {/* Left Thin Chain */}
          <g filter="url(#chain-shadow)">
            {[...Array(26)].map((_, i) => {
              const y = i * 12
              return i % 2 === 0 ? (
                // Vertical link facing front (thin 7px width)
                <rect key={`l-${i}`} x="266.5" y={y} width="7" height="16" rx="3.5" fill="none" stroke="url(#metal-grad)" strokeWidth="1.8" />
              ) : (
                // Horizontal link facing side
                <line key={`l-${i}`} x1="270" y1={y + 1} x2="270" y2={y + 13} stroke="url(#metal-vgrad)" strokeWidth="2.5" strokeLinecap="round" />
              )
            })}
          </g>

          {/* Right Thin Chain */}
          <g filter="url(#chain-shadow)">
            {[...Array(26)].map((_, i) => {
              const y = i * 12
              return i % 2 === 0 ? (
                // Vertical link facing front (thin 7px width)
                <rect key={`r-${i}`} x="566.5" y={y} width="7" height="16" rx="3.5" fill="none" stroke="url(#metal-grad)" strokeWidth="1.8" />
              ) : (
                // Horizontal link facing side
                <line key={`r-${i}`} x1="570" y1={y + 1} x2="570" y2={y + 13} stroke="url(#metal-vgrad)" strokeWidth="2.5" strokeLinecap="round" />
              )
            })}
          </g>

          {/* Metal Eyebolts screwed into top edge of board at y=315 */}
          {/* Left Eyebolt */}
          <g filter="url(#chain-shadow)">
            <circle cx="270" cy="315" r="5" fill="none" stroke="url(#metal-grad)" strokeWidth="2.5" />
            <rect x="268.5" y="319" width="3" height="6" fill="url(#metal-vgrad)" rx="1" />
          </g>

          {/* Right Eyebolt */}
          <g filter="url(#chain-shadow)">
            <circle cx="570" cy="317" r="5" fill="none" stroke="url(#metal-grad)" strokeWidth="2.5" />
            <rect x="568.5" y="321" width="3" height="6" fill="url(#metal-vgrad)" rx="1" />
          </g>

          {/* BOARD SHADOWS & BODY */}
          {/* 3D Depth Edges */}
          <use href="#board-shape" fill="#140803" transform="translate(0, 8)" />
          <use href="#board-shape" fill="#140803" transform="translate(0, 4)" />

          {/* Main Board with Wood Grain */}
          <use href="#board-shape" fill="#3d1d0c" filter="url(#wood-texture)" />

          {/* Left Tip Details */}
          <g fill="#e5e5e5" transform="translate(50, 350) scale(0.7) rotate(-20)" filter="url(#text-glow)">
            <path d="M 0,10 Q 15,-10 30,10 Q 15,15 0,10 Z" fill="none" stroke="#e5e5e5" strokeWidth="2" />
            <circle cx="45" cy="5" r="3" />
            <circle cx="55" cy="15" r="3" />
          </g>

          {/* Left Paw Prints */}
          <g fill="#e5e5e5" transform="translate(200, 355) scale(0.65) rotate(5)" filter="url(#text-glow)">
            <circle cx="15" cy="18" r="6" />
            <circle cx="30" cy="5" r="6" />
            <circle cx="48" cy="5" r="6" />
            <circle cx="63" cy="18" r="6" />
            <path d="M 22,38 Q 39,20 56,38 Q 50,60 39,52 Q 28,60 22,38 Z" />
          </g>

          {/* Right Paw Prints */}
          <g fill="#e5e5e5" transform="translate(680, 355) scale(0.7) rotate(15)" filter="url(#text-glow)">
            <circle cx="15" cy="18" r="6" />
            <circle cx="30" cy="5" r="6" />
            <circle cx="48" cy="5" r="6" />
            <circle cx="63" cy="18" r="6" />
            <path d="M 22,38 Q 39,20 56,38 Q 50,60 39,52 Q 28,60 22,38 Z" />
          </g>

          {/* Right Tip Details */}
          <g fill="#e5e5e5" transform="translate(740, 370) scale(0.6) rotate(30)" filter="url(#text-glow)">
            <circle cx="10" cy="5" r="3" />
            <circle cx="20" cy="15" r="3" />
            <circle cx="30" cy="5" r="3" />
          </g>

          {/* Text: MAD & NOMAD */}
          <text
            x="400"
            y="385"
            fontFamily="Georgia, serif"
            fontSize="68"
            fontWeight="bold"
            textAnchor="middle"
            letterSpacing="2"
            fill="#f4ebd9"
            filter="url(#text-glow)"
          >
            MAD &amp; NOMAD
          </text>

          {/* Distressing paint strokes */}
          <g stroke="#3d1d0c" strokeWidth="1.5" fill="none">
            <path d="M 220 350 Q 230 370 240 350" />
            <path d="M 260 360 L 265 380" />
            <path d="M 330 340 Q 335 360 340 340" />
            <path d="M 450 350 L 455 370" />
            <path d="M 500 355 Q 510 375 520 355" />
            <path d="M 550 345 L 555 365" />
          </g>
        </svg>
      </div>
    </div>
  )
}
