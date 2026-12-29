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

interface TagColors {
  paper: string;
  /** Dashed stitching and the eyelet. */
  trim: string;
  string: string;
  price: string;
  regularPrice: string;
  strike: string;
  snow: string;
}

const PURPLE = '#392962';
const CREAM = '#f3eee1';

/** Sampled from the wrapping paper and ribbons on the pack covers. */
const COLORS: Record<PackTheme, TagColors> = {
  story: {
    paper: '#d9589f',
    trim: CREAM,
    string: '#858b35',
    price: '#4a1224',
    regularPrice: '#4a1224',
    strike: '#8a2246',
    snow: CREAM,
  },
  blog: {
    paper: '#5a1026',
    trim: CREAM,
    string: '#d9589f',
    price: CREAM,
    regularPrice: '#ffafe4',
    strike: '#d9589f',
    snow: '#ffafe4',
  },
  all_in_one: {
    paper: '#55591f',
    trim: CREAM,
    string: '#8a2246',
    price: CREAM,
    regularPrice: '#ffafe4',
    strike: '#d9589f',
    snow: '#ffafe4',
  },
};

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

const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300];

interface SnowflakeProps {
  x: number;
  y: number;
  color: string;
  scale?: number;
}

function Snowflake({ x, y, color, scale = 1 }: SnowflakeProps) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
    >
      {SNOWFLAKE_ARMS.map((angle) => (
        <path key={angle} d="M0 0V-14M-4 -12L0 -8L4 -12" transform={`rotate(${angle})`} />
      ))}
    </g>
  );
}

interface GiftTagProps {
  colors: TagColors;
  price: string;
  regularPrice: string;
}

/** Gift tag tied on with string, in the colours of the pack's wrapping. */
function GiftTag({ colors, price, regularPrice }: GiftTagProps) {
  return (
    <g transform="rotate(-3 150 60)">
      <path
        d="M56 12L276 10Q290 10 290 24L292 98Q292 112 278 112L56 114Q50 114 46 109L17 73Q12 64 17 55L46 17Q50 12 56 12Z"
        fill={colors.paper}
        stroke={PURPLE}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M62 20L274 18Q282 18 282 26L284 96Q284 104 276 104L62 106"
        fill="none"
        stroke={colors.trim}
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />
      <circle cx="42" cy="63" r="9" fill={colors.trim} stroke={PURPLE} strokeWidth="2.5" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[
          { stroke: PURPLE, strokeWidth: 9 },
          { stroke: colors.string, strokeWidth: 5 },
        ].map((line) => (
          <path
            key={line.stroke}
            d="M42 63C24 38 4 40 8 52S30 66 42 63C56 34 76 28 74 42S56 62 42 63L26 92M42 63L62 91"
            {...line}
          />
        ))}
      </g>
      <CrossedOut x={162} y={43} size={32} fill={colors.regularPrice} stroke={colors.strike}>
        {regularPrice}
      </CrossedOut>
      <Label x={162} y={97} size={57} fill={colors.price}>
        {price}
      </Label>
      <Snowflake x={254} y={44} color={colors.snow} />
      <Snowflake x={262} y={82} color={colors.snow} scale={0.6} />
    </g>
  );
}

/**
 * Buy button for a New Year pack, a gift tag in that pack's colours. Prices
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
        <GiftTag colors={COLORS[theme]} price={price} regularPrice={regularPrice} />
      </svg>
    </button>
  );
}

export default PackPrice;
