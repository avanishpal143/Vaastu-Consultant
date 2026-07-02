import React from 'react';

interface LogoProps {
  variant?: 'primary' | 'horizontal' | 'monogram' | 'favicon';
  theme?: 'dark' | 'light' | 'gold';
  size?: number;
  className?: string;
}

const COLORS = {
  dark:  { primary: '#365C4D', secondary: '#B78A3A', text: '#1E1E1E' },
  light: { primary: '#FFFFFF', secondary: '#D4A853', text: '#FFFFFF' },
  gold:  { primary: '#B78A3A', secondary: '#D4A853', text: '#B78A3A' },
};

/* ─── Monogram / Favicon Mark ───────────────────────────────────────────────
   A sacred-geometry compass mark built from:
   - Outer thin circle (balance / wholeness)
   - 8-pointed star / mandala petal ring (directions / energy)
   - Inner lotus (4 petals, minimal)
   - Central dot (focus / consciousness)
────────────────────────────────────────────────────────────────────────────── */
export const LogoMark: React.FC<{ size?: number; theme?: 'dark' | 'light' | 'gold' }> = ({
  size = 48,
  theme = 'dark',
}) => {
  const c = COLORS[theme];
  const cx = size / 2;
  const cy = size / 2;
  const R = size * 0.46;   // outer ring radius
  const r1 = size * 0.30;  // petal tip radius
  const r2 = size * 0.16;  // inner lotus
  const dot = size * 0.04;

  // 8 compass points for star petals
  const petals = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const tipX = cx + r1 * Math.cos(angle);
    const tipY = cy + r1 * Math.sin(angle);
    const l = angle - 0.28;
    const rr = angle + 0.28;
    const base = size * 0.06;
    const lx = cx + base * Math.cos(l);
    const ly = cy + base * Math.sin(l);
    const rx = cx + base * Math.cos(rr);
    const ry = cy + base * Math.sin(rr);
    return `M ${cx} ${cy} Q ${lx} ${ly} ${tipX} ${tipY} Q ${rx} ${ry} ${cx} ${cy}`;
  });

  // 4 lotus petals (inner)
  const lotus = Array.from({ length: 4 }, (_, i) => {
    const angle = (i * Math.PI) / 2 - Math.PI / 2;
    const tipX = cx + r2 * Math.cos(angle);
    const tipY = cy + r2 * Math.sin(angle);
    const spread = size * 0.05;
    const l = angle - 0.55;
    const rr = angle + 0.55;
    const lx = cx + spread * Math.cos(l);
    const ly = cy + spread * Math.sin(l);
    const rx2 = cx + spread * Math.cos(rr);
    const ry2 = cy + spread * Math.sin(rr);
    return `M ${cx} ${cy} Q ${lx} ${ly} ${tipX} ${tipY} Q ${rx2} ${ry2} ${cx} ${cy}`;
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Sonam Sandhu Vastu Logo Mark"
    >
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={R} stroke={c.primary} strokeWidth={size * 0.018} fill="none" opacity={0.35} />

      {/* Inner thin ring */}
      <circle cx={cx} cy={cy} r={R * 0.72} stroke={c.secondary} strokeWidth={size * 0.01} fill="none" opacity={0.4} />

      {/* 8-pointed star petals */}
      {petals.map((d, i) => (
        <path
          key={`petal-${i}`}
          d={d}
          fill={i % 2 === 0 ? c.primary : c.secondary}
          opacity={i % 2 === 0 ? 0.85 : 0.65}
        />
      ))}

      {/* 4 inner lotus petals */}
      {lotus.map((d, i) => (
        <path
          key={`lotus-${i}`}
          d={d}
          fill={c.secondary}
          opacity={0.9}
        />
      ))}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r={dot} fill={c.primary} />

      {/* Cardinal direction ticks */}
      {[0, 90, 180, 270].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = cx + (R + size * 0.02) * Math.cos(rad);
        const y1 = cy + (R + size * 0.02) * Math.sin(rad);
        const x2 = cx + (R + size * 0.07) * Math.cos(rad);
        const y2 = cy + (R + size * 0.07) * Math.sin(rad);
        return (
          <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2}
            stroke={c.secondary} strokeWidth={size * 0.022} strokeLinecap="round" />
        );
      })}
    </svg>
  );
};

/* ─── Full Primary Logo (mark + wordmark stacked) ───────────────────────────── */
export const LogoPrimary: React.FC<LogoProps> = ({
  theme = 'dark',
  size = 200,
  className = '',
}) => {
  const c = COLORS[theme];
  const markSize = size * 0.38;

  return (
    <div className={`flex flex-col items-center gap-2 ${className}`} style={{ width: size }}>
      <LogoMark size={markSize} theme={theme} />
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: size * 0.115,
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: c.text,
            textTransform: 'uppercase',
            lineHeight: 1.1,
          }}
        >
          Sonam Sandhu
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: size * 0.055,
            fontWeight: 400,
            letterSpacing: '0.22em',
            color: c.secondary,
            textTransform: 'uppercase',
            marginTop: size * 0.02,
          }}
        >
          Vastu Consultant
        </div>
      </div>
    </div>
  );
};

/* ─── Horizontal Logo (mark left + wordmark right) ──────────────────────────── */
export const LogoHorizontal: React.FC<LogoProps> = ({
  theme = 'dark',
  size = 44,
  className = '',
}) => {
  const c = COLORS[theme];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <LogoMark size={size} theme={theme} />
      <div>
        <div
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: size * 0.52,
            fontWeight: 600,
            letterSpacing: '0.06em',
            color: c.text,
            textTransform: 'uppercase',
            lineHeight: 1.1,
          }}
        >
          Sonam Sandhu
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: size * 0.25,
            fontWeight: 400,
            letterSpacing: '0.18em',
            color: c.secondary,
            textTransform: 'uppercase',
          }}
        >
          Vastu Consultant
        </div>
      </div>
    </div>
  );
};

/* ─── Monogram ───────────────────────────────────────────────────────────────── */
export const LogoMonogram: React.FC<{ size?: number; theme?: 'dark' | 'light' | 'gold'; className?: string }> = ({
  size = 48,
  theme = 'dark',
  className = '',
}) => {
  const c = COLORS[theme];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="SS Monogram"
    >
      <rect width="48" height="48" rx="12" fill={c.primary} />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="22"
        fontWeight="600"
        fill={c.secondary}
        letterSpacing="2"
      >
        SS
      </text>
    </svg>
  );
};

/* Default export = Horizontal (used in Navbar) */
export default LogoHorizontal;
