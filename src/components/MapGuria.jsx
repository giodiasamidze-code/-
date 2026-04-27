/** Stylized illustrative map — not cartographically exact */
export function MapGuria() {
  return (
    <figure
      className="group/map relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-guria-deep/80 to-guria-forest/40 p-4 shadow-lg shadow-black/20 transition-[border-color,box-shadow,transform] duration-300 hover:border-guria-sand/40 hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.45)] sm:p-6"
      aria-label="გურიის მუნიციპალიტეტების ილუსტრაციული რუკა"
    >
      <svg
        viewBox="0 0 400 260"
        className="h-auto w-full origin-center text-guria-mist/90 transition duration-500 ease-out group-hover/map:scale-[1.02] group-hover/map:text-guria-cream/95"
        role="img"
      >
        <defs>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a5f6e" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0f3d4a" stopOpacity="1" />
          </linearGradient>
          <linearGradient id="landGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#40916c" />
            <stop offset="100%" stopColor="#2d6a4f" />
          </linearGradient>
          <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="400" height="260" fill="url(#seaGrad)" rx="12" />

        {/* abstract Guria-like coastal strip */}
        <path
          d="M0 180 Q80 120 160 130 T320 100 L400 90 L400 260 L0 260 Z"
          fill="url(#landGrad)"
          opacity="0.92"
          filter="url(#soft)"
        />
        <path
          d="M20 200 Q120 150 220 165 T380 140 L400 130 L400 260 L0 260 Z"
          fill="#2d6a4f"
          opacity="0.55"
        />

        {/* decorative mountain ridge */}
        <path
          d="M60 150 L90 90 L120 130 L150 70 L190 120 L230 60 L270 110 L310 75 L350 125"
          fill="none"
          stroke="rgba(254,250,224,0.35)"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <circle cx="120" cy="175" r="5" fill="#f4a261" />
        <text x="130" y="180" fill="#fefae0" fontSize="11" fontFamily="inherit">
          ოზურგეთი
        </text>

        <circle cx="230" cy="155" r="5" fill="#e76f51" />
        <text x="242" y="160" fill="#fefae0" fontSize="11" fontFamily="inherit">
          ჩოხატაური
        </text>

        <circle cx="300" cy="188" r="5" fill="#94d2bd" />
        <text x="312" y="193" fill="#fefae0" fontSize="11" fontFamily="inherit">
          ლანჩხუთი
        </text>

        <text
          x="16"
          y="36"
          fill="rgba(254,250,224,0.55)"
          fontSize="13"
          fontFamily="inherit"
        >
          შავი ზღვა
        </text>
      </svg>
      <figcaption className="mt-3 text-center text-xs text-guria-cream/55">
        ილუსტრაციული რუკა — სამი მუნიციპალიტეტი და სანაპირო ზოლი
      </figcaption>
    </figure>
  )
}
