export default function ScreenBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 min-h-[100dvh] overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 390 844"
        preserveAspectRatio="none"
        fill="none"
        style={{ opacity: 0.8 }}
      >
        <defs>
          <radialGradient id="lang-globe-fill" cx="35%" cy="28%" r="82%">
            <stop offset="0%" stopColor="#3b2a7a" />
            <stop offset="100%" stopColor="#120c2e" />
          </radialGradient>
          <clipPath id="lang-globe-clip">
            <circle cx="416" cy="40" r="190" />
          </clipPath>
        </defs>
        <g style={{ filter: 'drop-shadow(0 0 40px rgba(139,92,246,0.6))' }}>
          <circle cx="416" cy="40" r="190" fill="url(#lang-globe-fill)" />
        </g>
        <g clipPath="url(#lang-globe-clip)" fill="#5b43b0" opacity="0.55">
          <path d="M255 55C275 35 305 38 318 62C330 85 322 108 336 128C348 146 330 168 312 180C296 191 282 178 284 156C286 134 270 120 262 100C256 86 250 70 255 55Z" />
          <path d="M330 30C355 12 395 15 420 40C440 60 435 95 415 112C398 126 372 120 360 102C348 84 332 70 330 30Z" />
          <path d="M352 142C364 152 364 170 352 178C340 170 340 152 352 142Z" />
        </g>
        <path
          d="M251.5 -55A190 190 0 0 0 251.5 135"
          stroke="#c4a8ff"
          strokeWidth="1.5"
          opacity="0.55"
          style={{ filter: 'drop-shadow(0 0 8px rgba(196,168,255,0.7))' }}
        />
      </svg>
      <div
        className="absolute"
        style={{
          top: '-18%',
          right: '-24%',
          width: '90%',
          height: '62%',
          background:
            'radial-gradient(circle at 60% 40%, rgba(139,92,246,0.32), rgba(74,43,224,0.12) 42%, transparent 70%)',
          mixBlendMode: 'screen',
        }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 390 844"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <filter id="lang-orbit-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <ellipse
          cx="250"
          cy="128"
          rx="220"
          ry="146"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          opacity="0.5"
          filter="url(#lang-orbit-glow)"
          transform="rotate(-18 250 128)"
        />
        <path
          d="M70 96C140 18 286 18 376 128"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          opacity="0.5"
          filter="url(#lang-orbit-glow)"
        />
      </svg>
      <div
        className="absolute bottom-0 left-0 h-[42%] w-[62%]"
        style={{
          background:
            'radial-gradient(circle at 0% 100%, rgba(124,77,255,0.25), transparent 68%)',
        }}
      />
      <div
        className="absolute right-0 bottom-0 h-[38%] w-[58%]"
        style={{
          background:
            'radial-gradient(circle at 100% 100%, rgba(124,77,255,0.25), transparent 68%)',
        }}
      />
      <div
        className="absolute bottom-[-12%] left-[-18%] h-[38%] w-[70%] rotate-[24deg]"
        style={{
          background:
            'linear-gradient(90deg, rgba(74,43,224,0) 0%, rgba(124,77,255,0.18) 50%, rgba(74,43,224,0) 100%)',
        }}
      />
      <div
        className="absolute right-[-16%] bottom-[-10%] h-[34%] w-[64%] -rotate-[20deg]"
        style={{
          background:
            'linear-gradient(90deg, rgba(74,43,224,0) 0%, rgba(124,77,255,0.16) 50%, rgba(74,43,224,0) 100%)',
        }}
      />
    </div>
  )
}
