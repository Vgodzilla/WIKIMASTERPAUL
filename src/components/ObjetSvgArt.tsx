import type { ObjetSvgKind } from '../types/atlas';

function StudioBg({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={id} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#fffce8" />
          <stop offset="100%" stopColor="#f5e6a4" />
        </radialGradient>
      </defs>
      <rect width="240" height="180" fill={`url(#${id})`} />
    </>
  );
}

export function ObjetSvgArt({ kind }: { kind: ObjetSvgKind }) {
  switch (kind) {
    case 'apple':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <defs>
            <radialGradient id="obj-ap-bg" cx="50%" cy="46%" r="65%">
              <stop offset="0%" stopColor="#fffce8" />
              <stop offset="100%" stopColor="#f5e6a4" />
            </radialGradient>
            <linearGradient id="obj-ap-metal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f3f5f7" />
              <stop offset="45%" stopColor="#cbd2d9" />
              <stop offset="100%" stopColor="#7b8794" />
            </linearGradient>
          </defs>
          <rect width="240" height="180" fill="url(#obj-ap-bg)" />
          <ellipse cx="120" cy="146" rx="44" ry="8" fill="#cbb768" opacity=".32" />
          <g transform="translate(120 92)">
            <path
              d="M3-52c7-9 17-12 24-11 1 10-5 20-12 25-6 5-15 8-22 7-1-9 4-15 10-21z"
              fill="url(#obj-ap-metal)"
              stroke="#52606d"
              strokeWidth="1.4"
            />
            <path
              d="M36-10c0 16 12 24 13 25-2 6-6 14-12 21-6 8-12 15-21 15-8 0-11-5-21-5s-13 5-21 5c-8 0-15-8-21-16-12-17-19-46-8-64 6-9 16-15 26-15 9 0 16 5 21 5 5 0 14-6 24-5 4 0 16 2 24 13-1 1-14 8-14 21z"
              fill="url(#obj-ap-metal)"
              stroke="#52606d"
              strokeWidth="1.6"
            />
            <path
              d="M-24-28c-7 9-9 22-5 35"
              fill="none"
              stroke="#ffffff"
              strokeOpacity=".65"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 'sephora':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <defs>
            <radialGradient id="obj-sp-bg" cx="50%" cy="46%" r="65%">
              <stop offset="0%" stopColor="#fffce8" />
              <stop offset="100%" stopColor="#f5e6a4" />
            </radialGradient>
            <clipPath id="obj-sp-bag">
              <rect x="74" y="48" width="92" height="104" rx="6" />
            </clipPath>
          </defs>
          <rect width="240" height="180" fill="url(#obj-sp-bg)" />
          <ellipse cx="120" cy="156" rx="52" ry="8" fill="#cbb768" opacity=".32" />
          <path
            d="M98 52V38c0-11 9-19 22-19s22 8 22 19v14"
            fill="none"
            stroke="#18181b"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g clipPath="url(#obj-sp-bag)">
            <rect x="74" y="48" width="92" height="104" fill="#ffffff" />
            <rect x="74" y="48" width="13" height="104" fill="#141416" />
            <rect x="100" y="48" width="13" height="104" fill="#141416" />
            <rect x="126" y="48" width="13" height="104" fill="#141416" />
            <rect x="152" y="48" width="14" height="104" fill="#141416" />
          </g>
          <rect x="74" y="48" width="92" height="104" rx="6" fill="none" stroke="#141416" strokeWidth="2" />
          <rect x="86" y="86" width="68" height="26" rx="4" fill="#141416" stroke="#f5e6a4" strokeWidth="1.5" />
          <text
            x="120"
            y="103"
            textAnchor="middle"
            fontFamily="Outfit,Inter,sans-serif"
            fontSize="11.5"
            fontWeight="700"
            letterSpacing="2.4"
            fill="#ffffff"
          >
            SEPHORA
          </text>
        </svg>
      );

    case 'portfolio':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-pf-bg" />
          <ellipse cx="120" cy="152" rx="70" ry="9" fill="#cbb768" opacity=".35" />
          <rect x="52" y="38" width="136" height="104" rx="8" fill="#1d2430" stroke="#11151d" strokeWidth="2" />
          <rect x="52" y="38" width="14" height="104" rx="3" fill="#121720" />
          <rect x="76" y="50" width="100" height="78" rx="4" fill="#2563eb" opacity=".88" />
          <g stroke="#dbeafe" strokeWidth="1.1" opacity=".75" fill="none">
            <path d="M84 114H168M94 114V72l26-14 26 14v42" />
            <rect x="104" y="84" width="12" height="14" />
            <rect x="124" y="84" width="12" height="14" />
            <path d="M114 114v-12h12v12" />
            <line x1="84" y1="62" x2="168" y2="62" strokeDasharray="3 3" opacity=".5" />
          </g>
          <text
            x="126"
            y="138"
            textAnchor="middle"
            fontFamily="Outfit,Inter,sans-serif"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2.4"
            fill="#e2e8f0"
          >
            ARCHI · PORTFOLIO
          </text>
        </svg>
      );

    case 'stylo_brest':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-sb-bg" />
          <ellipse cx="120" cy="136" rx="68" ry="8" fill="#cbb768" opacity=".32" />
          <g transform="translate(120 92) rotate(-26)">
            <rect x="-72" y="-11" width="122" height="22" rx="11" fill="#1e3a5f" stroke="#0f223b" strokeWidth="1.8" />
            <rect x="-26" y="-11" width="38" height="22" fill="#ffffff" />
            <rect x="-26" y="-6" width="38" height="3.2" fill="#0f172a" />
            <rect x="-26" y="1" width="38" height="3.2" fill="#0f172a" />
            <polygon points="50,-10 74,0 50,10" fill="#cbd5e1" stroke="#475569" strokeWidth="1.4" />
            <polygon points="68,-2.5 76,0 68,2.5" fill="#0f172a" />
            <rect x="-66" y="-15" width="36" height="4.5" rx="2" fill="#e2e8f0" />
            <text
              x="28"
              y="3.5"
              textAnchor="middle"
              fontFamily="Outfit,Inter,sans-serif"
              fontSize="8.5"
              fontWeight="700"
              letterSpacing="1.6"
              fill="#f8fafc"
            >
              BREST
            </text>
          </g>
        </svg>
      );

    case 'paquet_clopes':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-pc-bg" />
          <ellipse cx="120" cy="154" rx="46" ry="8" fill="#cbb768" opacity=".34" />
          <g transform="translate(82 32)">
            <rect x="6" y="0" width="9" height="24" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="6" y="0" width="9" height="9" rx="1" fill="#d99b43" />
            <rect x="19" y="-6" width="9" height="30" rx="2" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
            <rect x="19" y="-6" width="9" height="10" rx="1" fill="#d99b43" />
            <rect x="0" y="16" width="76" height="102" rx="7" fill="#5c5346" stroke="#2d2821" strokeWidth="2" />
            <path d="M0 44h76" stroke="#2d2821" strokeWidth="2" />
            <rect x="10" y="54" width="56" height="42" rx="4" fill="#f5f3ef" stroke="#2d2821" strokeWidth="1.4" />
            <line x1="18" y1="68" x2="58" y2="68" stroke="#2d2821" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="22" y1="78" x2="54" y2="78" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
            <line x1="26" y1="86" x2="50" y2="86" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'ongle':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-on-bg" />
          <ellipse cx="120" cy="148" rx="40" ry="8" fill="#cbb768" opacity=".32" />
          <defs>
            <linearGradient id="obj-nail-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="50%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#be185d" />
            </linearGradient>
          </defs>
          <path
            d="M120 26c18 0 32 34 32 76 0 24-14 40-32 40s-32-16-32-40c0-42 14-76 32-76z"
            fill="url(#obj-nail-g)"
            stroke="#9d174d"
            strokeWidth="2"
          />
          <path
            d="M104 62c2-14 8-24 14-27"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity=".75"
          />
          <path
            d="M162 42l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"
            fill="#f59e0b"
          />
          <path
            d="M74 68l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"
            fill="#f472b6"
          />
        </svg>
      );

    case 'casquette_mit':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-cm-bg" />
          <ellipse cx="122" cy="142" rx="68" ry="10" fill="#cbb768" opacity=".35" />
          <path
            d="M52 108c0-38 28-64 64-64s64 26 64 64v12H52v-12z"
            fill="#27272a"
            stroke="#111113"
            strokeWidth="2.2"
          />
          <circle cx="116" cy="42" r="5" fill="#18181b" />
          <path
            d="M52 116c26-10 92-12 144 4 8 2.5 10 12 0 15-42 12-104 10-144-7v-12z"
            fill="#18181b"
            stroke="#09090b"
            strokeWidth="2"
          />
          <text
            x="116"
            y="95"
            textAnchor="middle"
            fontFamily="Outfit,Inter,sans-serif"
            fontSize="24"
            fontWeight="800"
            letterSpacing="3"
            fill="#ef4444"
          >
            MIT
          </text>
        </svg>
      );

    case 'verre_ulco':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-vu-bg" />
          <ellipse cx="120" cy="154" rx="44" ry="8" fill="#cbb768" opacity=".34" />
          <path
            d="M102 38c-4-8 4-14 0-22M120 36c-4-8 4-14 0-22M138 38c-4-8 4-14 0-22"
            fill="none"
            stroke="#a8874b"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity=".65"
          />
          <polygon
            points="78,48 162,48 150,148 90,148"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <polygon points="82,66 158,66 150,146 90,146" fill="#4a2c18" opacity=".9" />
          <rect x="82" y="84" width="76" height="32" rx="4" fill="#0284c7" />
          <text
            x="120"
            y="105"
            textAnchor="middle"
            fontFamily="Outfit,Inter,sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="2.4"
            fill="#ffffff"
          >
            ULCO
          </text>
          <ellipse cx="120" cy="48" rx="42" ry="7" fill="#3b2110" stroke="#334155" strokeWidth="2" />
        </svg>
      );

    case 'puff':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-pf2-bg" />
          <ellipse cx="120" cy="152" rx="34" ry="7" fill="#cbb768" opacity=".34" />
          <defs>
            <linearGradient id="obj-puff-g" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f9a8d4" />
              <stop offset="55%" stopColor="#c084fc" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <rect x="108" y="24" width="24" height="22" rx="6" fill="#f8fafc" stroke="#64748b" strokeWidth="1.6" />
          <rect x="96" y="42" width="48" height="104" rx="18" fill="url(#obj-puff-g)" stroke="#6d28d9" strokeWidth="2" />
          <rect x="105" y="54" width="6" height="76" rx="3" fill="#ffffff" opacity=".45" />
          <circle cx="120" cy="132" r="3.5" fill="#fef08a" />
          <circle cx="152" cy="34" r="7" fill="#ffffff" opacity=".6" />
          <circle cx="164" cy="24" r="10" fill="#ffffff" opacity=".45" />
        </svg>
      );

    case 'poster_tinder':
      return (
        <svg className="c-svg-art" viewBox="0 0 240 180" role="presentation" aria-hidden="true">
          <StudioBg id="obj-pt-bg" />
          <ellipse cx="120" cy="160" rx="54" ry="7" fill="#cbb768" opacity=".34" />
          <defs>
            <linearGradient id="obj-td-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ff6b6b" />
              <stop offset="100%" stopColor="#fe3c72" />
            </linearGradient>
          </defs>
          <rect x="68" y="18" width="104" height="138" rx="6" fill="#ffffff" stroke="#1f2937" strokeWidth="3.5" />
          <rect x="76" y="26" width="88" height="100" rx="3" fill="url(#obj-td-g)" />
          <path
            d="M122 44c9 14 22 22 22 39 0 14-11 25-24 25s-24-11-24-25c0-11 6-19 12-26 1 7 4 11 8 12-2-10 1-19 6-25z"
            fill="#ffffff"
          />
          <text
            x="120"
            y="144"
            textAnchor="middle"
            fontFamily="Outfit,Inter,sans-serif"
            fontSize="12"
            fontWeight="800"
            letterSpacing="2.8"
            fill="#1f2937"
          >
            ANVERS
          </text>
        </svg>
      );
  }
}
