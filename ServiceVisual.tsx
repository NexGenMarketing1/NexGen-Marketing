import { ServiceItem } from '../data/agencyData';
import { ResilientImage } from './ResilientImage';

interface ServiceVisualProps {
  type: ServiceItem['diagramType'];
  image?: string;
  alt?: string;
}

export function ServiceVisual({ type, image, alt }: ServiceVisualProps) {
  if (image) {
    return (
      <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-sky-400/20 bg-[#020618] sm:h-52">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.14),transparent_70%)]"
        />
        <ResilientImage
          src={image}
          alt={alt || 'NexGen Marketing Service'}
          fallbackLabel={alt || 'NexGen Marketing'}
          className="relative h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Secondary services (8-12) rendered in matching 3D-lit neon midnight-navy studio framing
  return (
    <div
      aria-hidden="true"
      className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-xl border border-sky-400/25 bg-gradient-to-br from-[#061136] via-[#040B24] to-[#080B2C] p-3 sm:h-52"
    >
      {/* Matching Dot Matrix Corners & Neon Horizon Wave */}
      <svg
        viewBox="0 0 400 220"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.02]"
        fill="none"
      >
        <defs>
          <linearGradient id={`wave-${type}`} x1="0" y1="160" x2="400" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="72%" stopColor="#C026D3" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={`bar-${type}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7DD3FC" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id={`screen-${type}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#07102E" stopOpacity="0.95" />
          </linearGradient>
          <filter id={`glow-${type}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer glowing inner frame */}
        <rect x="6" y="6" width="388" height="208" rx="14" stroke="#38BDF8" strokeOpacity="0.32" strokeWidth="1.2" />

        {/* Dot matrix top-left & bottom-right */}
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3, 4, 5].map((col) => (
            <circle
              key={`tl-${row}-${col}`}
              cx={22 + col * 10}
              cy={22 + row * 9}
              r="1.4"
              fill="#38BDF8"
              fillOpacity={0.38 - row * 0.06}
            />
          ))
        )}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3, 4].map((col) => (
            <circle
              key={`br-${row}-${col}`}
              cx={336 + col * 10}
              cy={172 + row * 9}
              r="1.4"
              fill="#38BDF8"
              fillOpacity="0.28"
            />
          ))
        )}

        {/* Sweeping glowing cyber wave */}
        <path
          d="M10 170 C 90 198, 175 135, 255 178 C 310 205, 355 162, 390 142"
          stroke={`url(#wave-${type})`}
          strokeWidth="3"
          filter={`url(#glow-${type})`}
        />
        <path
          d="M10 184 C 110 162, 200 202, 390 120"
          stroke="#2563EB"
          strokeOpacity="0.35"
          strokeWidth="1.6"
        />

        {/* Ascending glowing bar chart & arrow (consistent right motif) */}
        <g>
          <rect x="292" y="162" width="14" height="24" rx="2.5" fill={`url(#bar-${type})`} />
          <rect x="311" y="148" width="14" height="38" rx="2.5" fill={`url(#bar-${type})`} />
          <rect x="330" y="132" width="14" height="54" rx="2.5" fill={`url(#bar-${type})`} />
          <rect x="349" y="114" width="14" height="72" rx="2.5" fill={`url(#bar-${type})`} />
          <path
            d="M288 150 Q 326 138 358 98"
            stroke="#38BDF8"
            strokeWidth="3"
            strokeLinecap="round"
            filter={`url(#glow-${type})`}
          />
          <polygon points="362,92 349,97 359,107" fill="#7DD3FC" />
        </g>

        {/* Centerpiece Laptop / Glass Stage tailored per secondary service */}
        {type === 'social-mkt' && (
          <g>
            {/* Glowing broadcast hub */}
            <circle cx="82" cy="108" r="32" fill="#0F2A6E" fillOpacity="0.65" stroke="#38BDF8" strokeWidth="2" filter={`url(#glow-${type})`} />
            <circle cx="82" cy="108" r="14" fill="#38BDF8" />
            {/* Central 3D Device */}
            <rect x="136" y="54" width="128" height="96" rx="10" fill={`url(#screen-${type})`} stroke="#60A5FA" strokeWidth="1.8" />
            <rect x="148" y="68" width="104" height="46" rx="6" fill="#38BDF8" fillOpacity="0.18" stroke="#38BDF8" strokeOpacity="0.45" />
            <polygon points="195,83 195,99 209,91" fill="#7DD3FC" />
            <rect x="148" y="122" width="64" height="8" rx="4" fill="#93C5FD" fillOpacity="0.6" />
            <rect x="148" y="135" width="42" height="6" rx="3" fill="#38BDF8" fillOpacity="0.4" />
            {/* Floating social reaction badge */}
            <rect x="242" y="42" width="46" height="36" rx="9" fill="#C026D3" fillOpacity="0.85" stroke="#F0ABFC" strokeWidth="1.2" />
            <path d="M265 67 C257 61 255 55 259 52 C262 50 265 53 265 54 C265 53 268 50 271 52 C275 55 273 61 265 67Z" fill="#FFFFFF" />
          </g>
        )}

        {type === 'social-mgmt' && (
          <g>
            {/* Editorial calendar grid */}
            <rect x="52" y="64" width="64" height="82" rx="10" fill={`url(#screen-${type})`} stroke="#38BDF8" strokeWidth="1.6" />
            <rect x="64" y="78" width="40" height="22" rx="4" fill="#38BDF8" fillOpacity="0.28" />
            <rect x="64" y="108" width="40" height="8" rx="4" fill="#93C5FD" fillOpacity="0.55" />
            <rect x="64" y="122" width="28" height="8" rx="4" fill="#38BDF8" fillOpacity="0.4" />
            {/* Main Scheduler Window */}
            <rect x="132" y="50" width="138" height="104" rx="10" fill={`url(#screen-${type})`} stroke="#60A5FA" strokeWidth="1.8" />
            {[0, 1, 2].map((col) => (
              <g key={col} transform={`translate(${144 + col * 40}, 66)`}>
                <rect width="34" height="74" rx="5" fill="#0B1B4A" stroke={col === 1 ? '#38BDF8' : '#3B82F6'} strokeOpacity={col === 1 ? 0.9 : 0.35} />
                <rect x="5" y="7" width="24" height="18" rx="3" fill={col === 1 ? '#38BDF8' : '#60A5FA'} fillOpacity={col === 1 ? 0.45 : 0.2} />
                <rect x="5" y="32" width="24" height="5" rx="2.5" fill="#93C5FD" fillOpacity="0.5" />
                <rect x="5" y="42" width="18" height="5" rx="2.5" fill="#38BDF8" fillOpacity="0.4" />
              </g>
            ))}
          </g>
        )}

        {type === 'content' && (
          <g>
            {/* Creative Clapper / Script Pad */}
            <rect x="54" y="68" width="66" height="82" rx="10" fill={`url(#screen-${type})`} stroke="#A855F7" strokeWidth="1.6" />
            <rect x="66" y="84" width="42" height="7" rx="3.5" fill="#E9D5FF" fillOpacity="0.7" />
            <rect x="66" y="98" width="34" height="7" rx="3.5" fill="#38BDF8" fillOpacity="0.6" />
            <rect x="66" y="112" width="38" height="7" rx="3.5" fill="#93C5FD" fillOpacity="0.45" />
            {/* Studio Video Canvas */}
            <rect x="136" y="52" width="132" height="100" rx="10" fill={`url(#screen-${type})`} stroke="#38BDF8" strokeWidth="1.8" />
            <circle cx="202" cy="96" r="24" fill="#38BDF8" fillOpacity="0.2" stroke="#38BDF8" strokeWidth="1.8" filter={`url(#glow-${type})`} />
            <polygon points="196,86 196,106 214,96" fill="#FFFFFF" />
            <rect x="152" y="130" width="100" height="8" rx="4" fill="#1E3A8A" />
            <rect x="152" y="130" width="64" height="8" rx="4" fill="#38BDF8" />
          </g>
        )}

        {type === 'cro' && (
          <g>
            {/* Storefront Cart Icon */}
            <rect x="52" y="70" width="62" height="62" rx="14" fill="#0F2A6E" stroke="#38BDF8" strokeWidth="1.8" filter={`url(#glow-${type})`} />
            <path d="M68 88H74L79 110H98L102 94H76" stroke="#7DD3FC" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="82" cy="117" r="2.8" fill="#FFFFFF" />
            <circle cx="96" cy="117" r="2.8" fill="#FFFFFF" />
            {/* Store Analytics Dashboard */}
            <rect x="132" y="52" width="138" height="102" rx="10" fill={`url(#screen-${type})`} stroke="#60A5FA" strokeWidth="1.8" />
            <rect x="146" y="68" width="52" height="36" rx="5" fill="#38BDF8" fillOpacity="0.2" stroke="#38BDF8" strokeOpacity="0.5" />
            <path d="M156 92 L166 84 L174 88 L188 75" stroke="#7DD3FC" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="206" y="68" width="50" height="36" rx="5" fill="#2563EB" fillOpacity="0.28" />
            <circle cx="231" cy="86" r="11" stroke="#38BDF8" strokeWidth="3" strokeDasharray="48 16" />
            <rect x="146" y="114" width="110" height="24" rx="6" fill="#0284C7" fillOpacity="0.35" stroke="#38BDF8" strokeOpacity="0.5" />
            <path d="M162 126H212" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {type === 'consult' && (
          <g>
            {/* Strategy Compass / Roadmap Hub */}
            <circle cx="82" cy="108" r="32" fill="#0F2A6E" fillOpacity="0.75" stroke="#38BDF8" strokeWidth="2" filter={`url(#glow-${type})`} />
            <path d="M82 86V108L98 118" stroke="#7DD3FC" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            {/* Strategy Blueprint Tablet */}
            <rect x="132" y="52" width="138" height="102" rx="10" fill={`url(#screen-${type})`} stroke="#60A5FA" strokeWidth="1.8" />
            <rect x="148" y="68" width="106" height="22" rx="5" fill="#38BDF8" fillOpacity="0.2" stroke="#38BDF8" strokeOpacity="0.5" />
            <circle cx="162" cy="79" r="5" fill="#38BDF8" />
            <rect x="174" y="76" width="66" height="6" rx="3" fill="#E0F2FE" fillOpacity="0.75" />
            <rect x="148" y="99" width="106" height="20" rx="5" fill="#1E3A8A" fillOpacity="0.6" />
            <circle cx="162" cy="109" r="5" fill="#A855F7" />
            <rect x="174" y="106" width="54" height="6" rx="3" fill="#93C5FD" fillOpacity="0.6" />
            <rect x="148" y="127" width="106" height="16" rx="5" fill="#1E3A8A" fillOpacity="0.4" />
          </g>
        )}
      </svg>
    </div>
  );
}
