import { motion } from 'motion/react';

interface DoodleColorProps {
  stroke?: string;
  className?: string;
}

/**
 * Curved or wavy hand-drawn marker arrow with scroll-triggered SVG stroke drawing.
 */
export function AnimatedSketchArrow({
  variant = 'curve-right',
  stroke = '#111111',
  className = '',
}: DoodleColorProps & { variant?: 'curve-right' | 'wavy-down' | 'loop-right' | 'hook-left' }) {
  if (variant === 'wavy-down') {
    return (
      <svg
        viewBox="0 0 88 96"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none ${className}`}
      >
        <motion.path
          d="M22 6 C 48 18, 18 38, 46 52 C 66 62, 42 74, 52 88"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M36 80 L53 90 L63 73"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: 0.45, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  if (variant === 'loop-right') {
    return (
      <svg
        viewBox="0 0 150 84"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none ${className}`}
      >
        <motion.path
          d="M6 52 C 34 56, 62 46, 66 28 C 70 12, 46 10, 44 26 C 42 46, 94 52, 138 36"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M123 24 L141 35 L127 51"
          stroke={stroke}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, delay: 0.55, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  if (variant === 'hook-left') {
    return (
      <svg
        viewBox="0 0 110 64"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none ${className}`}
      >
        <motion.path
          d="M104 12 C 74 4, 34 14, 14 44"
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M10 29 L13 46 L30 42"
          stroke={stroke}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.3, delay: 0.4, ease: 'easeOut' }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 132 70"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M6 16 C 42 4, 88 12, 122 46"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M105 47 L124 48 L120 29"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.3, delay: 0.45, ease: 'easeOut' }}
      />
    </svg>
  );
}

/**
 * Rough hand-drawn circle around selected words or index labels.
 */
export function SketchCircle({
  stroke = '#B7FF00',
  className = '',
}: DoodleColorProps) {
  return (
    <svg
      viewBox="0 0 180 76"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M22 14 C 68 2, 152 6, 170 34 C 182 54, 134 72, 74 70 C 18 68, 4 46, 16 24 C 24 12, 54 10, 76 12"
        stroke={stroke}
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

/**
 * Imperfect marker-sweep underline beneath headings & titles.
 */
export function MarkerUnderline({
  stroke = '#B7FF00',
  className = '',
}: DoodleColorProps) {
  return (
    <svg
      viewBox="0 0 260 22"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M4 13 C 62 5, 168 6, 256 12"
        stroke={stroke}
        strokeWidth="7"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.path
        d="M22 18 C 96 14, 184 15, 238 17"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, delay: 0.25, ease: 'easeOut' }}
      />
    </svg>
  );
}

/**
 * Roughly drawn star / sparkle / asterisk doodles with slight hover rotation.
 */
export function SketchStar({
  stroke = '#111111',
  fill = 'none',
  className = '',
}: DoodleColorProps & { fill?: string }) {
  return (
    <motion.svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: 18, scale: 1.08 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <path
        d="M24 4 L29 18 L44 19 L32 28 L36 43 L23 34 L11 42 L15 27 L4 18 L19 17 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function SketchAsterisk({
  stroke = '#111111',
  className = '',
}: DoodleColorProps) {
  return (
    <motion.svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: 24 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <path
        d="M22 4 L21 40 M6 14 L38 30 M37 12 L7 31"
        stroke={stroke}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function SketchSparkle({
  fill = '#B7FF00',
  stroke = '#111111',
  className = '',
}: DoodleColorProps & { fill?: string }) {
  return (
    <motion.svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: -15, scale: 1.1 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <path
        d="M22 3 C24 14, 29 19, 41 22 C29 24, 24 29, 22 41 C20 29, 15 24, 3 22 C15 20, 20 14, 22 3 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function SketchLightning({
  fill = '#B7FF00',
  stroke = '#111111',
  className = '',
}: DoodleColorProps & { fill?: string }) {
  return (
    <motion.svg
      viewBox="0 0 42 56"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: 8, scale: 1.06 }}
      transition={{ duration: 0.18 }}
      className={className}
    >
      <path
        d="M24 3 L6 31 L20 31 L14 53 L36 23 L22 23 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

export function SketchSmiley({
  stroke = '#111111',
  fill = '#B7FF00',
  className = '',
}: DoodleColorProps & { fill?: string }) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: -8, scale: 1.06 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      <path
        d="M32 6 C48 5, 59 17, 58 33 C57 49, 45 59, 30 58 C14 57, 5 46, 6 30 C7 15, 18 7, 32 6 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path d="M22 23 L22 28" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M41 22 L41 28" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />
      <path
        d="M19 37 C24 46, 40 46, 45 36"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

export function SketchScribble({
  stroke = '#B7FF00',
  className = '',
}: DoodleColorProps) {
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M4 24 C 14 4, 24 28, 36 10 C 46 2, 54 28, 68 12 C 78 4, 88 26, 102 10 C 108 4, 112 18, 116 14"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function SketchSpeedLines({
  stroke = '#B7FF00',
  className = '',
}: DoodleColorProps) {
  return (
    <svg
      viewBox="0 0 88 56"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    >
      <motion.path
        d="M6 14 L52 10 M14 28 L76 26 M8 44 L44 42"
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function NeonStarburst({
  fill = '#B7FF00',
  stroke = '#111111',
  className = '',
}: DoodleColorProps & { fill?: string }) {
  return (
    <motion.svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      whileHover={{ rotate: 12 }}
      transition={{ duration: 0.25 }}
      className={className}
    >
      <path
        d="M50 4 L58 26 L79 12 L72 34 L96 36 L77 50 L95 66 L71 67 L78 89 L56 75 L49 96 L41 75 L20 88 L27 66 L4 64 L22 49 L6 33 L29 33 L22 11 L43 25 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

/**
 * Decorative masking-tape strip for collage / scrapbook corners.
 */
export function TapeStrip({
  tone = 'neon',
  className = '',
}: {
  tone?: 'neon' | 'paper' | 'dark';
  className?: string;
}) {
  const palette =
    tone === 'neon'
      ? 'bg-[#B7FF00] border-[#111111] text-[#111111]'
      : tone === 'dark'
        ? 'bg-[#111111] border-[#FFFFFF]/35 text-[#FFFFFF]'
        : 'bg-[#FFFFFF] border-[#111111] text-[#111111]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-5 w-16 border ${palette} opacity-95 shadow-xs ${className}`}
      style={{
        clipPath: 'polygon(4% 0%, 96% 2%, 100% 30%, 97% 65%, 100% 100%, 2% 98%, 0% 60%, 3% 25%)',
      }}
    />
  );
}

/**
 * Subtle floating / tilted sticker label strictly using White, Black, or Neon Green.
 */
export function CollageSticker({
  label,
  tone = 'neon',
  rotate = '-3deg',
  className = '',
}: {
  label: string;
  tone?: 'neon' | 'black' | 'white';
  rotate?: string;
  className?: string;
}) {
  const colors =
    tone === 'neon'
      ? 'bg-[#B7FF00] text-[#111111] border-[#111111] shadow-[3px_3px_0px_#111111]'
      : tone === 'black'
        ? 'bg-[#111111] text-[#FFFFFF] border-[#FFFFFF] shadow-[3px_3px_0px_#B7FF00]'
        : 'bg-[#FFFFFF] text-[#111111] border-[#111111] shadow-[3px_3px_0px_#B7FF00]';

  return (
    <motion.span
      animate={{ y: [0, -3, 0] }}
      transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      style={{ rotate }}
      className={`font-marker pointer-events-none inline-block border-2 px-3 py-1 text-[11px] tracking-wider uppercase whitespace-nowrap ${colors} ${className}`}
    >
      {label}
    </motion.span>
  );
}

/**
 * Torn-paper SVG edge separator for layered collage transitions between #FFFFFF and #111111 sections.
 */
export function TornPaperEdge({
  topColor = '#FFFFFF',
  bottomColor = '#111111',
  className = '',
}: {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${className}`}
      style={{ backgroundColor: bottomColor }}
    >
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-5 w-full md:h-7"
        fill="none"
      >
        <path
          d="M0 0 L1440 0 L1440 16 L1385 24 L1320 12 L1255 26 L1185 15 L1115 28 L1045 14 L975 25 L905 11 L835 27 L765 13 L695 26 L625 14 L555 29 L485 15 L415 25 L345 12 L275 28 L205 14 L135 26 L65 13 L0 24 Z"
          fill={topColor}
        />
      </svg>
    </div>
  );
}
