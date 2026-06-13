export function OwlMascot({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Maskot burung hantu imammgkacademy.com"
      role="img"
    >
      {/* Decorative sparkles */}
      <path
        d="M334 98 L338 86 L342 98 L354 102 L342 106 L338 118 L334 106 L322 102 Z"
        fill="#FBBF24"
        fillOpacity="0.75"
      />
      <circle cx="312" cy="142" r="3.5" fill="#FBBF24" fillOpacity="0.5" />
      <circle cx="350" cy="156" r="2" fill="#F97316" fillOpacity="0.5" />
      <path
        d="M66 152 L69 143 L72 152 L81 155 L72 158 L69 167 L66 158 L57 155 Z"
        fill="#F97316"
        fillOpacity="0.65"
      />
      <circle cx="56" cy="190" r="2.5" fill="#FBBF24" fillOpacity="0.45" />
      <circle cx="348" cy="112" r="2" fill="#FBBF24" fillOpacity="0.4" />

      {/* Drop shadow */}
      <ellipse cx="200" cy="463" rx="94" ry="13" fill="#172033" fillOpacity="0.09" />

      {/* Feet / talons */}
      <path d="M162 418 L140 450" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M162 418 L153 452" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M162 418 L166 452" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M162 418 L177 448" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M238 418 L221 450" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M238 418 L234 452" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M238 418 L242 452" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M238 418 L255 448" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />

      {/* Left wing */}
      <path
        d="M112 282 C70 255 52 308 64 350 C74 382 112 402 150 410 C128 390 114 354 120 306 Z"
        fill="#F97316"
      />
      <path d="M104 295 C82 308 68 330 70 358" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" fillOpacity="0" opacity="0.5" />
      <path d="M90 322 C76 338 70 360 76 384" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" fillOpacity="0" opacity="0.35" />

      {/* Right wing */}
      <path
        d="M288 282 C330 255 348 308 336 350 C326 382 288 402 250 410 C272 390 286 354 280 306 Z"
        fill="#F97316"
      />
      <path d="M296 295 C318 308 332 330 330 358" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" fillOpacity="0" opacity="0.5" />
      <path d="M310 322 C324 338 330 360 324 384" stroke="#EA580C" strokeWidth="1.5" strokeLinecap="round" fillOpacity="0" opacity="0.35" />

      {/* Body */}
      <ellipse cx="200" cy="314" rx="90" ry="106" fill="#FBBF24" />

      {/* Body feather rows */}
      <path d="M128 286 Q143 276 158 286 Q173 276 188 286" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.6" />
      <path d="M212 286 Q227 276 242 286 Q257 276 272 286" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.6" />
      <path d="M118 308 Q133 298 148 308 Q163 298 178 308 Q193 298 208 308" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.5" />
      <path d="M202 308 Q217 298 232 308 Q247 298 262 308 Q275 298 284 308" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.5" />
      <path d="M116 330 Q131 320 146 330 Q161 320 176 330 Q191 320 206 330" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.4" />
      <path d="M200 330 Q215 320 230 330 Q245 320 260 330 Q274 320 284 330" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.4" />

      {/* Belly */}
      <ellipse cx="200" cy="330" rx="52" ry="76" fill="#FEF3C7" />

      {/* Belly feather texture */}
      <path d="M163 300 Q175 290 187 300 Q199 290 211 300 Q223 290 235 300" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fillOpacity="0" />
      <path d="M159 322 Q171 312 183 322 Q195 312 207 322 Q219 312 231 322 Q240 312 243 322" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fillOpacity="0" />
      <path d="M161 344 Q173 334 185 344 Q197 334 209 344 Q221 334 233 344" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fillOpacity="0" />
      <path d="M164 366 Q176 356 188 366 Q200 356 212 366 Q224 356 236 366" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fillOpacity="0" />
      <path d="M168 388 Q180 378 192 388 Q204 378 216 388 Q226 378 234 388" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" fillOpacity="0" />

      {/* Head */}
      <circle cx="200" cy="183" r="83" fill="#FBBF24" />

      {/* Left ear tuft */}
      <path d="M151 116 L133 74 L165 110" fill="#F97316" />
      <path d="M147 113 L132 78 L157 108" fill="#EA580C" fillOpacity="0.38" />

      {/* Right ear tuft */}
      <path d="M249 116 L267 74 L235 110" fill="#F97316" />
      <path d="M253 113 L268 78 L243 108" fill="#EA580C" fillOpacity="0.38" />

      {/* Facial disc */}
      <ellipse cx="200" cy="190" rx="65" ry="62" fill="#FEF3C7" fillOpacity="0.52" />

      {/* Left eye */}
      <circle cx="172" cy="184" r="30" fill="white" />
      <circle cx="172" cy="184" r="30" fill="none" stroke="#F97316" strokeWidth="3.5" />
      <circle cx="172" cy="184" r="20" fill="#92400E" />
      <circle cx="172" cy="184" r="11" fill="#1C1917" />
      <circle cx="163" cy="175" r="5" fill="white" />
      <circle cx="178" cy="188" r="2.5" fill="white" fillOpacity="0.6" />

      {/* Right eye */}
      <circle cx="228" cy="184" r="30" fill="white" />
      <circle cx="228" cy="184" r="30" fill="none" stroke="#F97316" strokeWidth="3.5" />
      <circle cx="228" cy="184" r="20" fill="#92400E" />
      <circle cx="228" cy="184" r="11" fill="#1C1917" />
      <circle cx="219" cy="175" r="5" fill="white" />
      <circle cx="234" cy="188" r="2.5" fill="white" fillOpacity="0.6" />

      {/* Eyebrow marks */}
      <path d="M147 165 Q172 157 197 165" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.55" />
      <path d="M203 165 Q228 157 253 165" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" fillOpacity="0" opacity="0.55" />

      {/* Beak */}
      <path d="M190 212 Q200 234 210 212 Q200 204 190 212 Z" fill="#EA580C" />
      <line x1="190" y1="212" x2="210" y2="212" stroke="#C2410C" strokeWidth="1.5" strokeLinecap="round" />

      {/* Graduation cap — band */}
      <rect x="158" y="106" width="84" height="16" rx="5" fill="#1E293B" />
      {/* Cap board */}
      <polygon points="200,76 140,102 260,102" fill="#172033" />
      <rect x="140" y="100" width="120" height="9" rx="2" fill="#1E293B" />
      {/* Tassel cord */}
      <path
        d="M248 103 C252 116 254 132 252 148 C251 156 250 162 248 167"
        stroke="#FBBF24"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Tassel bob */}
      <circle cx="248" cy="169" r="6" fill="#FBBF24" />
      {/* Tassel fringe */}
      <line x1="243" y1="174" x2="241" y2="187" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      <line x1="248" y1="175" x2="248" y2="189" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
      <line x1="253" y1="174" x2="255" y2="187" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />

      {/* Small scroll/book at belly */}
      <rect x="162" y="358" width="76" height="52" rx="4" fill="#172033" />
      <rect x="168" y="363" width="64" height="42" rx="2" fill="#F8F4EF" />
      <rect x="162" y="358" width="10" height="52" rx="4" fill="#0F172A" />
      <line x1="174" y1="373" x2="226" y2="373" stroke="#D4C5B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="174" y1="381" x2="226" y2="381" stroke="#D4C5B0" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="174" y1="389" x2="210" y2="389" stroke="#D4C5B0" strokeWidth="1.5" strokeLinecap="round" />
      <text
        x="222"
        y="392"
        textAnchor="middle"
        fill="#F97316"
        fontSize="15"
        fontWeight="bold"
        fontFamily="serif"
      >
        語
      </text>
    </svg>
  );
}
