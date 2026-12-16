import { useMemo } from 'react';

const W = 200;
const H = 328;
const PZ =
  'M0 0H14a6 6 0 1 1 12 0H40V14a6 6 0 1 0 0 12V40H26a6 6 0 1 0-12 0H0V26a6 6 0 1 1 0-12z';

const PIECES = [
  { x: 34, y: 44, rot: -24, sc: 1.55, fill: '#9CB8FF' },
  { x: 168, y: 66, rot: 26, sc: 1.45, fill: '#86E3F0' },
  { x: 24, y: 138, rot: -40, sc: 1.35, fill: '#BCD6FF' },
  { x: 36, y: 262, rot: 16, sc: 1.5, fill: '#78B2F2' },
  { x: 172, y: 200, rot: -26, sc: 1.45, fill: '#A4E8F2' },
  { x: 168, y: 296, rot: 14, sc: 1.3, fill: '#8AA4EC' },
];

export function PackSvg() {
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
      aria-label="Paquet de cinq cartes Atlas Master Paul"
    >
      <defs>
        <clipPath id="pkc">
          <path d={bodyPath} />
        </clipPath>
        <linearGradient id="pkh" x1="0" x2="1">
          <stop offset="0" stopColor="#b9c7d4" />
          <stop offset=".08" stopColor="#e8eff5" />
          <stop offset=".22" stopColor="#ffffff" />
          <stop offset=".78" stopColor="#ffffff" />
          <stop offset=".92" stopColor="#e6edf4" />
          <stop offset="1" stopColor="#b5c4d2" />
        </linearGradient>
        <linearGradient id="pkv" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9bccc" stopOpacity=".75" />
          <stop offset=".07" stopColor="#d4e0ea" stopOpacity=".25" />
          <stop offset=".16" stopColor="#fff" stopOpacity="0" />
          <stop offset=".84" stopColor="#fff" stopOpacity="0" />
          <stop offset=".93" stopColor="#d4e0ea" stopOpacity=".25" />
          <stop offset="1" stopColor="#a9bccc" stopOpacity=".75" />
        </linearGradient>
        <radialGradient id="pkr" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".6" stopColor="#eaf6ff" stopOpacity=".35" />
          <stop offset="1" stopColor="#cfe6f7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pks" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <pattern
          id="wv"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(32)"
        >
          <path
            d="M0 7Q3.5 1 7 7T14 7"
            fill="none"
            stroke="#fff"
            strokeOpacity=".6"
            strokeWidth="2.2"
          />
        </pattern>
      </defs>

      <path d={bodyPath} fill="url(#pkh)" />

      <g clipPath="url(#pkc)">
        <rect width={W} height={H} fill="url(#pkr)" />
        {PIECES.map((p, idx) => (
          <g
            key={idx}
            transform={`translate(${p.x} ${p.y}) rotate(${p.rot}) scale(${p.sc}) translate(-20 -20)`}
          >
            <path d={PZ} fill={p.fill} opacity=".95" />
            <path d={PZ} fill="url(#wv)" />
            <path d={PZ} fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="1" />
          </g>
        ))}
        <rect width={W} height={H} fill="url(#pkv)" />
        <g stroke="#7f95a8" strokeOpacity=".22" strokeWidth="1">
          {crimpLines.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>
        <path d="M-20 70L70 -20L120 -20L-20 120Z" fill="url(#pks)" opacity=".55" />
        <rect x="0" y="0" width="14" height={H} fill="#9fb2c3" opacity=".12" />
        <rect x={W - 14} y="0" width="14" height={H} fill="#9fb2c3" opacity=".14" />
      </g>

      <g
        textAnchor="middle"
        fontFamily="Outfit,Inter,system-ui,sans-serif"
        transform="translate(100 160) scale(1.2) translate(-100 -158)"
      >
        <ellipse cx="100" cy="158" rx="60" ry="70" fill="url(#pkr)" />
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
      </g>
    </svg>
  );
}
