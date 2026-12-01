import { type SVGProps, useId } from 'react';
import styles from './illustrations.module.css';

/*
 * Nazar illustration set.
 *
 * Original line-style artwork built around one motif: a lens/eye with data points
 * in orbit. Colours come from CSS custom properties (see global.css) so every
 * illustration adapts to light and dark themes:
 *   --nz-ill-ink     outlines
 *   --nz-ill-soft    pale fills
 *   --nz-ill-paper   card / window fills
 *   --nz-teal, --nz-violet  accents
 */

type IllustrationProps = SVGProps<SVGSVGElement> & { size?: number | string };

function Frame({
  size,
  viewBox,
  children,
  className,
  ...props
}: IllustrationProps & { viewBox: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBox}
      width={size ?? '100%'}
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={[styles.illustration, className].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </svg>
  );
}

const INK = 'var(--nz-ill-ink)';
const SOFT = 'var(--nz-ill-soft)';
const PAPER = 'var(--nz-ill-paper)';
const TEAL = 'var(--nz-teal)';
const VIOLET = 'var(--nz-violet)';

/** Small eye/lens glyph reused across the set. */
function Lens({
  cx,
  cy,
  r,
  gradientId,
}: {
  cx: number;
  cy: number;
  r: number;
  gradientId: string;
}) {
  const w = r * 1.9;
  const h = r * 1.15;
  return (
    <g>
      <path
        d={`M${cx - w} ${cy}C${cx - w * 0.55} ${cy - h} ${cx + w * 0.55} ${cy - h} ${cx + w} ${cy}C${cx + w * 0.55} ${cy + h} ${cx - w * 0.55} ${cy + h} ${cx - w} ${cy}Z`}
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx={cx} cy={cy} r={r * 0.62} fill={`url(#${gradientId})`} />
      <circle cx={cx} cy={cy} r={r * 0.26} fill="var(--nz-logo-pupil, #1b1b3a)" />
      <circle cx={cx + r * 0.2} cy={cy - r * 0.22} r={r * 0.1} fill="#fff" />
    </g>
  );
}

function AuroraGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
      <stop stopColor={TEAL} />
      <stop offset="1" stopColor={VIOLET} />
    </linearGradient>
  );
}

function useIds(...names: string[]) {
  const base = useId().replace(/:/g, '');
  return names.map(n => `nz-${n}-${base}`);
}

/** Empty state: no websites added yet. */
export function NoWebsitesIllustration(props: IllustrationProps) {
  const [g] = useIds('g');
  return (
    <Frame viewBox="0 0 240 180" {...props}>
      <defs>
        <AuroraGradient id={g} />
      </defs>
      <ellipse cx="120" cy="96" rx="104" ry="56" fill={SOFT} />
      <ellipse
        cx="120"
        cy="92"
        rx="108"
        ry="40"
        stroke={VIOLET}
        strokeOpacity=".45"
        strokeWidth="1.5"
        strokeDasharray="3 6"
        className={styles.orbit}
      />
      <rect
        x="58"
        y="40"
        width="124"
        height="96"
        rx="14"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M58 60h124" stroke={INK} strokeWidth="2" />
      <circle cx="72" cy="50" r="3" fill={TEAL} />
      <circle cx="82" cy="50" r="3" fill={VIOLET} fillOpacity=".7" />
      <circle cx="92" cy="50" r="3" fill={INK} fillOpacity=".25" />
      <circle
        cx="120"
        cy="98"
        r="22"
        stroke={INK}
        strokeOpacity=".5"
        strokeWidth="2"
        strokeDasharray="5 5"
      />
      <path d="M120 88v20M110 98h20" stroke={TEAL} strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="96" r="5" fill={TEAL} className={styles.float} />
      <circle cx="222" cy="80" r="4" fill={VIOLET} className={styles.floatAlt} />
      <Lens cx={196} cy={36} r={12} gradientId={g} />
    </Frame>
  );
}

/** Empty state: website exists but no data yet. */
export function NoDataIllustration(props: IllustrationProps) {
  const [g] = useIds('g');
  return (
    <Frame viewBox="0 0 240 180" {...props}>
      <defs>
        <AuroraGradient id={g} />
      </defs>
      <rect x="28" y="34" width="184" height="118" rx="16" fill={SOFT} />
      <path d="M48 132h144M48 132V56" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path
        d="M48 112h144M48 92h144M48 72h144"
        stroke={INK}
        strokeOpacity=".12"
        strokeWidth="1.5"
      />
      <path
        d="M52 124h132"
        stroke={TEAL}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 8"
      />
      <circle cx="148" cy="78" r="26" fill={PAPER} stroke={INK} strokeWidth="2" />
      <path d="M167 97l20 20" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Lens cx={148} cy={78} r={14} gradientId={g} />
      <circle cx="84" cy="70" r="4" fill={VIOLET} className={styles.float} />
      <circle cx="104" cy="52" r="3" fill={TEAL} className={styles.floatAlt} />
      <circle cx="70" cy="96" r="2.5" fill={INK} fillOpacity=".35" />
    </Frame>
  );
}

/** Empty state: no reports / boards yet. */
export function NoReportsIllustration(props: IllustrationProps) {
  const [g] = useIds('g');
  return (
    <Frame viewBox="0 0 240 180" {...props}>
      <defs>
        <AuroraGradient id={g} />
      </defs>
      <ellipse cx="120" cy="150" rx="88" ry="10" fill={SOFT} />
      <rect
        x="84"
        y="26"
        width="100"
        height="110"
        rx="14"
        fill={SOFT}
        stroke={INK}
        strokeOpacity=".4"
        strokeWidth="2"
        transform="rotate(8 134 81)"
      />
      <rect
        x="58"
        y="34"
        width="104"
        height="112"
        rx="14"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <path
        d="M74 54h48M74 66h30"
        stroke={INK}
        strokeOpacity=".5"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="76" y="104" width="12" height="28" rx="4" fill={TEAL} fillOpacity=".35" />
      <rect x="96" y="92" width="12" height="40" rx="4" fill={TEAL} fillOpacity=".6" />
      <rect x="116" y="82" width="12" height="50" rx="4" fill={VIOLET} fillOpacity=".55" />
      <rect
        x="136"
        y="98"
        width="12"
        height="34"
        rx="4"
        fill={INK}
        fillOpacity=".12"
        strokeDasharray="3 3"
      />
      <circle cx="186" cy="54" r="22" fill={PAPER} stroke={INK} strokeWidth="2" />
      <Lens cx={186} cy={54} r={12} gradientId={g} />
      <circle cx="40" cy="80" r="4" fill={VIOLET} className={styles.float} />
      <circle cx="210" cy="112" r="3.5" fill={TEAL} className={styles.floatAlt} />
    </Frame>
  );
}

/** Onboarding: connect your site, the snippet sends data to Nazar. */
export function OnboardingIllustration(props: IllustrationProps) {
  const [g] = useIds('g');
  return (
    <Frame viewBox="0 0 320 160" {...props}>
      <defs>
        <AuroraGradient id={g} />
      </defs>
      <rect
        x="10"
        y="22"
        width="132"
        height="104"
        rx="14"
        fill={PAPER}
        stroke={INK}
        strokeWidth="2"
      />
      <path d="M10 42h132" stroke={INK} strokeWidth="2" />
      <circle cx="24" cy="32" r="3" fill={TEAL} />
      <circle cx="34" cy="32" r="3" fill={VIOLET} fillOpacity=".7" />
      <path
        d="M50 70l-14 14 14 14M102 70l14 14-14 14M84 64l-16 40"
        stroke={TEAL}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M146 76c34-30 74-30 108 0"
        stroke={VIOLET}
        strokeOpacity=".55"
        strokeWidth="2"
        strokeDasharray="4 7"
        className={styles.flow}
      />
      <circle cx="178" cy="60" r="4" fill={TEAL} className={styles.float} />
      <circle cx="214" cy="58" r="3" fill={VIOLET} className={styles.floatAlt} />
      <circle cx="270" cy="96" r="40" fill={SOFT} />
      <circle
        cx="270"
        cy="96"
        r="30"
        stroke={INK}
        strokeOpacity=".25"
        strokeWidth="1.5"
        strokeDasharray="3 5"
      />
      <Lens cx={270} cy={96} r={20} gradientId={g} />
    </Frame>
  );
}

/** 404: the lens is the zero, and one data point has drifted off its orbit. */
export function NotFoundIllustration(props: IllustrationProps) {
  const [g] = useIds('g');
  return (
    <Frame viewBox="0 0 360 200" {...props}>
      <defs>
        <AuroraGradient id={g} />
      </defs>
      <ellipse cx="180" cy="104" rx="170" ry="80" fill={SOFT} />
      <text
        x="62"
        y="140"
        fontSize="112"
        fontWeight="700"
        fill={INK}
        textAnchor="middle"
        fontFamily="var(--zen-font-family), sans-serif"
      >
        4
      </text>
      <text
        x="298"
        y="140"
        fontSize="112"
        fontWeight="700"
        fill={INK}
        textAnchor="middle"
        fontFamily="var(--zen-font-family), sans-serif"
      >
        4
      </text>
      <ellipse
        cx="180"
        cy="100"
        rx="74"
        ry="30"
        stroke={VIOLET}
        strokeOpacity=".5"
        strokeWidth="1.5"
        strokeDasharray="3 6"
        transform="rotate(-14 180 100)"
        className={styles.orbit}
      />
      <circle cx="180" cy="100" r="46" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <Lens cx={180} cy={100} r={26} gradientId={g} />
      <path
        d="M250 70c18-10 30-26 34-44"
        stroke={TEAL}
        strokeOpacity=".7"
        strokeWidth="2"
        strokeDasharray="2 6"
        strokeLinecap="round"
      />
      <circle cx="286" cy="22" r="6" fill={TEAL} className={styles.float} />
      <circle cx="110" cy="62" r="4" fill={VIOLET} className={styles.floatAlt} />
    </Frame>
  );
}

/** Large hero artwork for the login screen. */
export function LoginIllustration(props: IllustrationProps) {
  const [g, halo] = useIds('g', 'halo');
  return (
    <Frame viewBox="0 0 480 440" {...props}>
      <defs>
        <AuroraGradient id={g} />
        <radialGradient id={halo} cx="0.5" cy="0.5" r="0.5">
          <stop stopColor={TEAL} stopOpacity=".28" />
          <stop offset=".6" stopColor={VIOLET} stopOpacity=".12" />
          <stop offset="1" stopColor={VIOLET} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="210" r="200" fill={`url(#${halo})`} />
      {/* concentric rings: a nod to the nazar amulet */}
      <circle cx="240" cy="210" r="132" stroke={INK} strokeOpacity=".12" strokeWidth="1.5" />
      <circle cx="240" cy="210" r="98" stroke={INK} strokeOpacity=".18" strokeWidth="1.5" />
      <ellipse
        cx="240"
        cy="210"
        rx="176"
        ry="64"
        stroke={TEAL}
        strokeOpacity=".55"
        strokeWidth="1.5"
        strokeDasharray="4 7"
        transform="rotate(-18 240 210)"
        className={styles.orbit}
      />
      <ellipse
        cx="240"
        cy="210"
        rx="150"
        ry="52"
        stroke={VIOLET}
        strokeOpacity=".5"
        strokeWidth="1.5"
        strokeDasharray="2 6"
        transform="rotate(24 240 210)"
      />
      <circle cx="240" cy="210" r="66" fill={PAPER} stroke={INK} strokeWidth="2.5" />
      <Lens cx={240} cy={210} r={38} gradientId={g} />
      {/* orbiting data points */}
      <circle cx="80" cy="262" r="8" fill={TEAL} className={styles.float} />
      <circle cx="396" cy="150" r="6" fill={VIOLET} className={styles.floatAlt} />
      <circle cx="360" cy="300" r="5" fill={TEAL} fillOpacity=".7" />
      <circle cx="126" cy="128" r="4" fill={VIOLET} fillOpacity=".8" />
      {/* floating stat card */}
      <g className={styles.floatSlow}>
        <rect
          x="300"
          y="44"
          width="148"
          height="78"
          rx="16"
          fill={PAPER}
          stroke={INK}
          strokeOpacity=".2"
          strokeWidth="1.5"
        />
        <rect x="316" y="60" width="44" height="6" rx="3" fill={INK} fillOpacity=".25" />
        <rect x="316" y="76" width="70" height="12" rx="4" fill={INK} fillOpacity=".75" />
        <path
          d="M316 108l18-6 16 4 18-12 16 6 20-14 18 2"
          stroke={TEAL}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      {/* floating bar card */}
      <g className={styles.floatSlowAlt}>
        <rect
          x="34"
          y="320"
          width="150"
          height="88"
          rx="16"
          fill={PAPER}
          stroke={INK}
          strokeOpacity=".2"
          strokeWidth="1.5"
        />
        <rect x="50" y="336" width="54" height="6" rx="3" fill={INK} fillOpacity=".25" />
        <rect x="52" y="372" width="14" height="22" rx="4" fill={TEAL} fillOpacity=".45" />
        <rect x="74" y="362" width="14" height="32" rx="4" fill={TEAL} fillOpacity=".7" />
        <rect x="96" y="354" width="14" height="40" rx="4" fill={VIOLET} fillOpacity=".65" />
        <rect x="118" y="366" width="14" height="28" rx="4" fill={TEAL} fillOpacity=".55" />
        <rect x="140" y="358" width="14" height="36" rx="4" fill={VIOLET} fillOpacity=".45" />
      </g>
    </Frame>
  );
}
