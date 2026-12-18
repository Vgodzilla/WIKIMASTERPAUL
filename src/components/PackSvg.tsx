import { useMemo } from 'react';
import type { PackKind } from '../types/atlas';

const W = 200;
const H = 328;
const PZ =
  'M0 0H14a6 6 0 1 1 12 0H40V14a6 6 0 1 0 0 12V40H26a6 6 0 1 0-12 0H0V26a6 6 0 1 1 0-12z';

const CLASSIC_PIECES = [
  { x: 34, y: 44, rot: -24, sc: 1.55, fill: '#9CB8FF' },
  { x: 168, y: 66, rot: 26, sc: 1.45, fill: '#86E3F0' },
  { x: 24, y: 138, rot: -40, sc: 1.35, fill: '#BCD6FF' },
  { x: 36, y: 262, rot: 16, sc: 1.5, fill: '#78B2F2' },
  { x: 172, y: 200, rot: -26, sc: 1.45, fill: '#A4E8F2' },
  { x: 168, y: 296, rot: 14, sc: 1.3, fill: '#8AA4EC' },
];

const OBJET_PIECES = [
  { x: 34, y: 44, rot: -24, sc: 1.55, fill: '#F7E28B' },
  { x: 168, y: 66, rot: 26, sc: 1.45, fill: '#FBEBA8' },
  { x: 24, y: 138, rot: -40, sc: 1.35, fill: '#F5DA72' },
  { x: 36, y: 262, rot: 16, sc: 1.5, fill: '#F2D36B' },
  { x: 172, y: 200, rot: -26, sc: 1.45, fill: '#FBE99E' },
  { x: 168, y: 296, rot: 14, sc: 1.3, fill: '#EED06B' },
];

const DARK_PIECES = [
  { x: 34, y: 44, rot: -24, sc: 1.55, fill: '#991b1b' },
  { x: 168, y: 66, rot: 26, sc: 1.45, fill: '#7f1d1d' },
  { x: 24, y: 138, rot: -40, sc: 1.35, fill: '#b91c1c' },
  { x: 36, y: 262, rot: 16, sc: 1.5, fill: '#7f1d1d' },
  { x: 172, y: 200, rot: -26, sc: 1.45, fill: '#dc2626' },
  { x: 168, y: 296, rot: 14, sc: 1.3, fill: '#991b1b' },
];

const PACK_GHOSTS = [
  { x: 34, y: 86, sc: 0.56, rot: -12, op: 0.24 },
  { x: 162, y: 112, sc: 0.62, rot: 14, op: 0.22 },
  { x: 38, y: 214, sc: 0.6, rot: -8, op: 0.22 },
  { x: 158, y: 248, sc: 0.52, rot: 10, op: 0.2 },
];

interface PackSvgProps {
  variant?: PackKind;
}

export function PackSvg({ variant = 'classic' }: PackSvgProps) {
  const isObjets = variant === 'objets';
  const isDark = variant === 'ulco_dark';
  const uid = isObjets ? 'obj' : isDark ? 'drk' : 'cls';
  const pieces = isObjets
    ? OBJET_PIECES
    : isDark
      ? DARK_PIECES
      : CLASSIC_PIECES;

  const { bodyPath, crimpLines } = useMemo(() => {
    let top = '';
    for (let i = 0; i <= W; i += 5) {
      top += `${i ? ' L' : 'M'}${i} ${(i / 5) % 2 ? 0 : 4.5}`;
    }
    let body = `${top} L${W} ${H - 4.5}`;
    for (let i = W; i >= 0; i -= 5) {
      body += ` L${i} ${(i / 5) % 2 ? H : H - 4.5}`;
    }
    body += ' Z';

    const lines: string[] = [];
    for (let i = 8; i < W - 6; i += 5) {
      lines.push(`M${i} 6V15M${i} ${H - 15}V${H - 6}`);
    }
    return { bodyPath: body, crimpLines: lines };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        isObjets
          ? 'Paquet spécial Les objets de trois cartes'
          : isDark
            ? 'Paquet spécial La face sombre de l’ULCO de trois cartes'
            : 'Paquet de cinq cartes Atlas Master Paul'
      }
    >
      <defs>
        <clipPath id={`pkc-${uid}`}>
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id={`pkh-${uid}`} x1="0" x2="1">
          {isObjets ? (
            <>
              <stop offset="0" stopColor="#dfd08e" />
              <stop offset=".08" stopColor="#fbf2c4" />
              <stop offset=".22" stopColor="#fffbe4" />
              <stop offset=".78" stopColor="#fffbe4" />
              <stop offset=".92" stopColor="#f9efb9" />
              <stop offset="1" stopColor="#dac983" />
            </>
          ) : isDark ? (
            <>
              <stop offset="0" stopColor="#080607" />
              <stop offset=".1" stopColor="#1b0d10" />
              <stop offset=".25" stopColor="#120c0e" />
              <stop offset=".75" stopColor="#120c0e" />
              <stop offset=".9" stopColor="#200d11" />
              <stop offset="1" stopColor="#070506" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#b9c7d4" />
              <stop offset=".08" stopColor="#e8eff5" />
              <stop offset=".22" stopColor="#ffffff" />
              <stop offset=".78" stopColor="#ffffff" />
              <stop offset=".92" stopColor="#e6edf4" />
              <stop offset="1" stopColor="#b5c4d2" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`pkv-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop
            offset="0"
            stopColor={isObjets ? '#cbb765' : isDark ? '#7f1d1d' : '#a9bccc'}
            stopOpacity={isDark ? '.6' : '.7'}
          />
          <stop
            offset=".07"
            stopColor={isObjets ? '#ecdea0' : isDark ? '#450a0a' : '#d4e0ea'}
            stopOpacity=".25"
          />
          <stop offset=".16" stopColor="#fff" stopOpacity="0" />
          <stop offset=".84" stopColor="#fff" stopOpacity="0" />
          <stop
            offset=".93"
            stopColor={isObjets ? '#ecdea0' : isDark ? '#450a0a' : '#d4e0ea'}
            stopOpacity=".25"
          />
          <stop
            offset="1"
            stopColor={isObjets ? '#cbb765' : isDark ? '#7f1d1d' : '#a9bccc'}
            stopOpacity={isDark ? '.6' : '.7'}
          />
        </linearGradient>
        <radialGradient id={`pkr-${uid}`} cx=".5" cy=".5" r=".6">
          <stop
            offset="0"
            stopColor={isObjets ? '#fffdf0' : isDark ? '#2a0b10' : '#fff'}
            stopOpacity=".95"
          />
          <stop
            offset=".6"
            stopColor={isObjets ? '#fcf3c6' : isDark ? '#18090c' : '#eaf6ff'}
            stopOpacity={isDark ? '.78' : '.4'}
          />
          <stop
            offset="1"
            stopColor={isObjets ? '#f4e396' : isDark ? '#0a0708' : '#cfe6f7'}
            stopOpacity="0"
          />
        </radialGradient>
        <linearGradient id={`pks-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop
            offset=".5"
            stopColor={isDark ? '#ef4444' : '#fff'}
            stopOpacity={isDark ? '.24' : '.7'}
          />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern
          id={`wv-${uid}`}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path
            d="M0 7Q3.5 1 7 7T14 7"
            fill="none"
            stroke={isDark ? '#fca5a5' : '#fff'}
            strokeOpacity={isDark ? '.24' : '.6'}
            strokeWidth="2.2"
          />
        </pattern>
      </defs>

      <path d={bodyPath} fill={`url(#pkh-${uid})`} />

      <g clipPath={`url(#pkc-${uid})`}>
        <rect width={W} height={H} fill={`url(#pkr-${uid})`} />
        {pieces.map((p, idx) => (
          <g
            key={idx}
            transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${p.sc}) translate(-20 -20)`}
          >
            <path d={PZ} fill={p.fill} opacity={isDark ? '.68' : '.92'} />
            <path d={PZ} fill={`url(#wv-${uid})`} />
            <path
              d={PZ}
              fill="none"
              stroke={isDark ? '#f87171' : '#fff'}
              strokeOpacity={isDark ? '.35' : '.55'}
              strokeWidth="1"
            />
          </g>
        ))}

        {isDark &&
          PACK_GHOSTS.map((g, idx) => (
            <g
              key={idx}
              transform={`translate(${g.x} ${g.y}) rotate(${g.rot}) scale(${g.sc}) translate(-20 -22)`}
              opacity={g.op}
            >
              <path
                d="M20 4C11 4 6 11 6 20v18l4.5-4 4.5 4 5-4 5 4 4.5-4 4.5 4V20C34 11 29 4 20 4z"
                fill="#fecaca"
              />
              <circle cx="15" cy="18" r="2.3" fill="#450a0a" />
              <circle cx="25" cy="18" r="2.3" fill="#450a0a" />
              <ellipse cx="20" cy="24.5" rx="2.2" ry="3" fill="#450a0a" />
            </g>
          ))}

        <rect width={W} height={H} fill={`url(#pkv-${uid})`} />
        <g
          stroke={isObjets ? '#9c8634' : isDark ? '#ef4444' : '#7f95a8'}
          strokeOpacity={isDark ? '.32' : '.24'}
          strokeWidth="1"
        >
          {crimpLines.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>
        <path
          d="M-20 70L70 -20L120 -20L-20 120Z"
          fill={`url(#pks-${uid})`}
          opacity=".55"
        />
        <rect
          x="0"
          y="0"
          width="14"
          height={H}
          fill={isObjets ? '#bfa952' : isDark ? '#dc2626' : '#9fb2c3'}
          opacity={isDark ? '.16' : '.14'}
        />
        <rect
          x={W - 14}
          y="0"
          width="14"
          height={H}
          fill={isObjets ? '#bfa952' : isDark ? '#dc2626' : '#9fb2c3'}
          opacity={isDark ? '.18' : '.16'}
        />
      </g>

      <g
        textAnchor="middle"
        fontFamily="Outfit,Inter,system-ui,sans-serif"
        transform="translate(100 160) scale(1.2) translate(-100 -158)"
      >
        <ellipse cx="100" cy="158" rx="60" ry="70" fill={`url(#pkr-${uid})`} />
        {isObjets ? (
          <>
            <text
              x="100"
              y="124"
              fontSize="17"
              fontWeight="700"
              fill="#2b2308"
              letterSpacing="2.2"
            >
              LES OBJETS
            </text>
            <text
              x="100"
              y="142"
              fontSize="10.5"
              fontWeight="700"
              fill="#8a6c14"
              letterSpacing="2.1"
            >
              3 CARTES · 3 %
            </text>
            <g
              transform="translate(75 162)"
              fill="none"
              stroke="#2b2308"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon
                points="25,4 46,15 46,37 25,48 4,37 4,15"
                fill="#f6e38f"
                fillOpacity=".5"
              />
              <polyline points="4,15 25,26 46,15" />
              <line x1="25" y1="26" x2="25" y2="48" />
            </g>
          </>
        ) : isDark ? (
          <>
            <text
              x="100"
              y="119"
              fontSize="13.5"
              fontWeight="700"
              fill="#fef2f2"
              letterSpacing="1.8"
            >
              LA FACE SOMBRE
            </text>
            <text
              x="100"
              y="137"
              fontSize="11"
              fontWeight="700"
              fill="#f87171"
              letterSpacing="2.4"
            >
              DE L’ULCO
            </text>
            <circle
              cx="100"
              cy="185"
              r="29"
              fill="#140709"
              fillOpacity=".7"
              stroke="#ef4444"
              strokeWidth="1.7"
              opacity=".85"
            />
            <circle
              cx="100"
              cy="185"
              r="23"
              fill="none"
              stroke="#fca5a5"
              strokeWidth=".9"
              opacity=".35"
            />
            <g transform="translate(80 163)">
              <path
                d="M20 4C11 4 6 11 6 20v19l4.5-4 4.5 4 5-4 5 4 4.5-4 4.5 4V20C34 11 29 4 20 4z"
                fill="#fef2f2"
                fillOpacity=".92"
              />
              <circle cx="15" cy="18" r="2.5" fill="#dc2626" />
              <circle cx="25" cy="18" r="2.5" fill="#dc2626" />
              <ellipse cx="20" cy="25" rx="2.4" ry="3.2" fill="#1c0a0d" />
            </g>
          </>
        ) : (
          <>
            <text
              x="100"
              y="124"
              fontSize="25"
              fontWeight="700"
              fill="#0d1417"
              letterSpacing="3.2"
            >
              ATLAS
            </text>
            <text
              x="100"
              y="144"
              fontSize="11.5"
              fontWeight="700"
              fill="#1B6FA8"
              letterSpacing="2.4"
            >
              MASTER PAUL
            </text>
            <circle
              cx="100"
              cy="188"
              r="30"
              fill="none"
              stroke="#0d1417"
              strokeWidth="1.8"
              opacity=".78"
            />
            <circle
              cx="100"
              cy="188"
              r="23.5"
              fill="none"
              stroke="#0d1417"
              strokeWidth="1"
              opacity=".38"
            />
            <path
              d="M100 160l6.3 21.7 21.7 6.3-21.7 6.3-6.3 21.7-6.3-21.7-21.7-6.3 21.7-6.3z"
              fill="#0d1417"
            />
          </>
        )}
      </g>
    </svg>
  );
}
