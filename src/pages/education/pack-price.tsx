import type { ReactNode } from 'react';

import type { PackTheme } from './lecture';

interface PackPriceProps {
  theme: PackTheme;
  /** What the pack costs during the sale, e.g. "4500 Р". */
  price: string;
  /** What its contents cost separately; drawn crossed out. */
  regularPrice: string;
  className?: string;
  onClick: () => void;
}

/** Sampled from the wrapping paper on the pack covers. */
const PINK = '#d9589f';
const PINK_LIGHT = '#ffafe4';
const PINK_DARK = '#a83677';
const OLIVE = '#55591f';
const OLIVE_LIGHT = '#858b35';
const BURGUNDY = '#4a1224';
const CREAM = '#f3eee1';
const PURPLE = '#392962';

interface LabelProps {
  x: number;
  y: number;
  size: number;
  fill: string;
  weight?: number;
  children: string;
}

function Label({ x, y, size, fill, weight = 800, children }: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontFamily="var(--font-heading)"
      fontSize={size}
      fontWeight={weight}
      fill={fill}
    >
      {children}
    </text>
  );
}

/**
 * The regular price with a slanted pen stroke through it. The stroke is sized
 * from the label's length, so it still covers the text if the price changes.
 */
function CrossedOut({ stroke, ...label }: LabelProps & { stroke: string }) {
  const half = label.children.length * label.size * 0.19 + 4;
  const middle = label.y - label.size * 0.32;
  const rise = label.size * 0.32;

  return (
    <>
      <Label {...label} weight={600} />
      <path
        d={`M${label.x - half} ${middle + rise}Q${label.x} ${middle - 1} ${label.x + half} ${middle - rise}`}
        fill="none"
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </>
  );
}

type Artwork = (props: { price: string; regularPrice: string }) => ReactNode;

/** Satin swallowtail ribbon with a holly sprig, to go with the pink bow. */
const RibbonArt: Artwork = ({ price, regularPrice }) => (
  <>
    <g stroke={PURPLE} strokeWidth="2.5" strokeLinejoin="round">
      <path d="M72 46L5 43L24 75L4 106L72 109Z" fill={PINK_DARK} />
      <path d="M228 46L295 43L276 75L296 106L228 109Z" fill={PINK_DARK} />
      <path d="M44 92L72 109V90Z" fill={BURGUNDY} />
      <path d="M256 92L228 109V90Z" fill={BURGUNDY} />
      <path d="M43 31Q150 23 257 31L256 93Q150 86 44 93Z" fill={PINK} />
    </g>
    <path
      d="M48 38Q150 30 252 38M49 86Q150 79 251 86"
      fill="none"
      stroke={PINK_LIGHT}
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />
    <Label x={134} y={77} size={54} fill={BURGUNDY}>
      {price}
    </Label>

    <g
      transform="translate(49 34) scale(1.15)"
      stroke={PURPLE}
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path
        d="M0 0Q-5 -9 -13 -7Q-14 -15 -23 -13Q-25 -21 -36 -20Q-34 -10 -27 -8Q-28 0 -19 0Q-14 7 0 0Z"
        fill={OLIVE_LIGHT}
      />
      <path
        d="M0 0Q-2 -10 6 -13Q3 -21 12 -23Q12 -31 23 -33Q27 -23 21 -18Q25 -11 17 -8Q13 1 0 0Z"
        fill={OLIVE_LIGHT}
      />
      <path d="M-4 -2L-28 -15M3 -4L19 -27" fill="none" stroke={OLIVE} strokeWidth="1.5" />
      <circle cx="-5" cy="3" r="6" fill={BURGUNDY} />
      <circle cx="7" cy="2" r="6" fill={PINK_LIGHT} />
      <circle cx="0" cy="-7" r="6" fill={BURGUNDY} />
    </g>

    {/* Round paper label, echoing the one on the cover */}
    <g transform="rotate(8 244 36)">
      <circle cx="244" cy="36" r="37" fill={CREAM} stroke={PURPLE} strokeWidth="2.5" />
      <circle cx="244" cy="36" r="32" fill="none" stroke={OLIVE} strokeWidth="1.5" />
      <CrossedOut x={244} y={45} size={27} fill={BURGUNDY} stroke={PINK}>
        {regularPrice}
      </CrossedOut>
    </g>
  </>
);

const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300];

function Snowflake({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke={PINK_LIGHT}
      strokeWidth="2"
      strokeLinecap="round"
    >
      {SNOWFLAKE_ARMS.map((angle) => (
        <path key={angle} d="M0 0V-14M-4 -12L0 -8L4 -12" transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

/** Olive gift tag tied on with the same burgundy string as the parcel. */
const TagArt: Artwork = ({ price, regularPrice }) => (
  <g transform="rotate(-3 150 60)">
    <path
      d="M56 12L276 10Q290 10 290 24L292 98Q292 112 278 112L56 114Q50 114 46 109L17 73Q12 64 17 55L46 17Q50 12 56 12Z"
      fill={OLIVE}
      stroke={PURPLE}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M62 20L274 18Q282 18 282 26L284 96Q284 104 276 104L62 106"
      fill="none"
      stroke={CREAM}
      strokeWidth="1.5"
      strokeDasharray="5 4"
    />
    <circle cx="42" cy="63" r="9" fill={CREAM} stroke={PURPLE} strokeWidth="2.5" />
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[
        { stroke: PURPLE, strokeWidth: 9 },
        { stroke: '#8a2246', strokeWidth: 5 },
      ].map((line) => (
        <path
          key={line.stroke}
          d="M42 63C24 38 4 40 8 52S30 66 42 63C56 34 76 28 74 42S56 62 42 63L26 92M42 63L62 91"
          {...line}
        />
      ))}
    </g>
    <CrossedOut x={162} y={43} size={32} fill={PINK_LIGHT} stroke={PINK}>
      {regularPrice}
    </CrossedOut>
    <Label x={162} y={97} size={57} fill={CREAM}>
      {price}
    </Label>
    <Snowflake x={254} y={44} />
    <Snowflake x={262} y={82} scale={0.6} />
  </g>
);

/** Christmas cracker: harlequin ends like the paper, tied with olive ribbon. */
const CrackerArt: Artwork = ({ price, regularPrice }) => {
  const end = (
    <>
      <path
        d="M62 42L8 17L15 32L4 45L14 60L4 76L15 90L8 105L62 80Z"
        fill={PINK}
        stroke={PURPLE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M14 60L27 42L40 61L27 80ZM40 61L50 47L60 61L50 75ZM27 42L18 22L42 33ZM27 80L18 100L42 89Z"
        fill={BURGUNDY}
      />
    </>
  );
  const tie = (
    <rect
      x="55"
      y="37"
      width="13"
      height="48"
      rx="5"
      fill={OLIVE_LIGHT}
      stroke={PURPLE}
      strokeWidth="2.5"
    />
  );
  const mirror = 'matrix(-1 0 0 1 300 0)';

  return (
    <>
      {end}
      <g transform={mirror}>{end}</g>
      <path
        d="M76 9Q150 4 224 9Q233 10 234 20Q238 61 234 102Q233 112 224 113Q150 118 76 113Q67 112 66 102Q62 61 66 20Q67 10 76 9Z"
        fill={PURPLE}
        stroke={PINK_LIGHT}
        strokeWidth="2.5"
      />
      <path
        d="M80 17Q150 12 220 17M80 105Q150 110 220 105"
        fill="none"
        stroke={OLIVE_LIGHT}
        strokeWidth="3"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      {tie}
      <g transform={mirror}>{tie}</g>
      <CrossedOut x={150} y={43} size={32} fill={PINK_LIGHT} stroke={PINK}>
        {regularPrice}
      </CrossedOut>
      <Label x={150} y={97} size={57} fill={CREAM}>
        {price}
      </Label>
    </>
  );
};

const ARTWORK: Record<PackTheme, Artwork> = {
  story: RibbonArt,
  blog: TagArt,
  all_in_one: CrackerArt,
};

/**
 * Buy button for a New Year pack, drawn to match that pack's wrapping. Prices
 * are SVG text inside the artwork, so they scale with it at every size.
 */
function PackPrice({ theme, price, regularPrice, className = '', onClick }: PackPriceProps) {
  return (
    <button
      type="button"
      className={`pack-price ${className}`}
      aria-label={`Купить за ${price}, обычная цена ${regularPrice}`}
      onClick={(e) => {
        // On a card, buying must not also open the modal behind it.
        e.stopPropagation();
        onClick();
      }}
    >
      <svg viewBox="0 0 300 122" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {ARTWORK[theme]({ price, regularPrice })}
      </svg>
    </button>
  );
}

export default PackPrice;
