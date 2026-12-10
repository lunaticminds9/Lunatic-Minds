import type { DesignPlaceholderVariant, VideoPlaceholderVariant } from '../data/portfolioConfig';

export function DesignPlaceholderArtwork({
  variant,
  title,
  category,
}: {
  variant: DesignPlaceholderVariant;
  title: string;
  category: string;
}) {
  switch (variant) {
    case 'swiss-brand':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111111] p-6 text-[#FFFFFF]">
          <div className="flex items-center justify-between border-b border-[#FFFFFF]/15 pb-3 font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/70">
            <span>IDENTITY SYSTEM · 01</span>
            <span className="text-[#B7FF00]">GRID 12×12</span>
          </div>
          <div className="my-auto grid grid-cols-12 items-center gap-3 py-4">
            <div className="col-span-7">
              <p className="font-display text-4xl leading-none tracking-tight uppercase md:text-5xl">
                FORM
                <br />
                <span className="text-[#B7FF00]">SYSTEM</span>
              </p>
              <p className="mt-3 font-ui text-[11px] uppercase tracking-wider text-[#FFFFFF]/65">
                {category}
              </p>
            </div>
            <div className="col-span-5 flex justify-end">
              <svg viewBox="0 0 120 120" className="h-24 w-24 md:h-28 md:w-28" aria-hidden="true">
                <rect x="6" y="6" width="108" height="108" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="60" cy="60" r="36" fill="#B7FF00" />
                <line x1="6" y1="60" x2="114" y2="60" stroke="#111111" strokeWidth="2" />
                <line x1="60" y1="6" x2="60" y2="114" stroke="#111111" strokeWidth="2" />
              </svg>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#FFFFFF]/15 pt-3 font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/55">
            <span>REPLACEABLE VISUAL</span>
            <span>UPLOAD IMAGE IN MODAL</span>
          </div>
        </div>
      );

    case 'social-grid':
      return (
        <div className="bg-swiss-dots relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-6 text-[#111111]">
          <div className="flex items-center justify-between font-ui text-[10px] font-semibold tracking-widest uppercase">
            <span>FEED SERIES · 02</span>
            <span className="bg-[#B7FF00] px-1.5 py-0.5 text-[#111111]">4:5 / 9:16</span>
          </div>
          <div className="my-auto py-4">
            <div className="border-2 border-[#111111] bg-[#FFFFFF] p-4 shadow-[6px_6px_0px_#111111]">
              <p className="font-display text-4xl leading-[0.95] uppercase">
                SCROLL
                <br />
                STOPPING
                <br />
                TYPE.
              </p>
              <div className="mt-4 h-3 w-20 bg-[#B7FF00]" />
            </div>
          </div>
          <div className="font-hand text-xl text-[#111111]">Swipe layout study →</div>
        </div>
      );

    case 'campaign-bold':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#B7FF00] p-6 text-[#111111]">
          <div className="flex items-center justify-between font-ui text-[10px] font-semibold tracking-widest uppercase">
            <span>CAMPAIGN KV · 03</span>
            <span>PRINT / OOH</span>
          </div>
          <div className="my-auto">
            <p className="font-display text-5xl leading-[0.9] uppercase">
              MAKE
              <br />
              NOISE.
            </p>
          </div>
          <div className="flex items-center justify-between border-t border-[#111111]/25 pt-3 font-ui text-[10px] font-semibold tracking-widest uppercase">
            <span>{category}</span>
            <span>+</span>
          </div>
        </div>
      );

    case 'culinary-menu':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111111] p-6 text-[#FFFFFF]">
          <div className="flex items-center justify-between font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/60">
            <span>PRINT &amp; MENU · 04</span>
            <span>PACKAGING</span>
          </div>
          <div className="my-auto flex flex-col items-center justify-center border border-[#FFFFFF]/20 py-6 text-center">
            <div className="h-10 w-10 rounded-full border-2 border-[#B7FF00]" />
            <p className="font-display mt-3 text-3xl tracking-wide uppercase">TABLE &amp; CRAFT</p>
            <p className="font-hand mt-1 text-lg text-[#B7FF00]">Editorial print specimen</p>
          </div>
          <div className="font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/50">
            REPLACEABLE DESIGN SLOT
          </div>
        </div>
      );

    case 'photo-prism':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111111] p-6 text-[#FFFFFF]">
          <svg
            viewBox="0 0 300 400"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <polygon points="150,40 270,340 30,340" fill="none" stroke="#B7FF00" strokeWidth="2.5" />
            <circle cx="150" cy="210" r="68" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="5 5" />
            <line x1="0" y1="210" x2="300" y2="210" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1" />
          </svg>
          <div className="relative z-10 flex items-center justify-between font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/70">
            <span>COMPOSITE · 05</span>
            <span className="text-[#B7FF00]">KEY ART</span>
          </div>
          <div className="relative z-10 mt-auto">
            <p className="font-display text-3xl uppercase leading-none">
              VISUAL
              <br />
              SYNTHESIS
            </p>
            <p className="mt-2 font-ui text-[11px] uppercase tracking-wider text-[#FFFFFF]/65">
              {title}
            </p>
          </div>
        </div>
      );

    case 'logo-system':
    default:
      return (
        <div className="bg-swiss-dots relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#FFFFFF] p-6 text-[#111111]">
          <div className="flex items-center justify-between border-b border-[#111111]/15 pb-3 font-ui text-[10px] font-semibold tracking-widest uppercase">
            <span>MARK &amp; GRID · 06</span>
            <span>VECTOR SPEC</span>
          </div>
          <div className="my-auto grid grid-cols-12 items-center gap-4 py-4">
            <div className="col-span-5 flex items-center justify-center border border-[#111111] bg-[#111111] py-6">
              <svg viewBox="0 0 80 80" className="h-16 w-16" aria-hidden="true">
                <path d="M12 68 L40 12 L68 68 Z" fill="none" stroke="#FFFFFF" strokeWidth="4" />
                <circle cx="40" cy="48" r="10" fill="#B7FF00" />
              </svg>
            </div>
            <div className="col-span-7">
              <p className="font-display text-3xl uppercase leading-none md:text-4xl">
                GEOMETRIC
                <br />
                MONOGRAM
              </p>
              <p className="mt-2 font-ui text-xs text-[#111111]/70">
                Scalable mark construction &amp; digital usage spec.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-[#111111]/15 pt-3 font-ui text-[10px] font-semibold tracking-widest uppercase">
            <span>{category}</span>
            <span className="bg-[#B7FF00] px-1.5 py-0.5">REPLACEABLE</span>
          </div>
        </div>
      );
  }
}

export function VideoPlaceholderArtwork({
  variant,
  aspectRatio,
  duration,
}: {
  variant: VideoPlaceholderVariant;
  aspectRatio: '9:16' | '16:9';
  duration: string;
}) {
  const isVertical = aspectRatio === '9:16';

  const variantLabels: Record<VideoPlaceholderVariant, { tag: string; headline: string }> = {
    'reel-kinetic': { tag: '9:16 REEL CUT', headline: 'BEAT-SYNC\nMOTION' },
    'brand-promo': { tag: '16:9 ANTHEM', headline: 'BRAND STORY\nPACING' },
    'product-spot': { tag: '16:9 SPOT', headline: 'MACRO\nRHYTHM' },
    'food-motion': { tag: '9:16 CULINARY', headline: 'TEXTURE\nIN MOTION' },
    'cinema-cut': { tag: '16:9 CINEMA', headline: 'VISUAL\nESSAY' },
    'campaign-edit': { tag: '9:16 CAMPAIGN', headline: 'HIGH-HOOK\nSOCIAL EDIT' },
  };

  const info = variantLabels[variant];

  return (
    <div className="bg-swiss-dots-dark relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#111111] p-5 text-[#FFFFFF]">
      {/* Subtle geometric frame lines */}
      <div className="pointer-events-none absolute inset-4 border border-[#FFFFFF]/12" />
      <div className="pointer-events-none absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-[#FFFFFF]/8" />

      <div className="relative z-10 flex items-center justify-between font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/70">
        <span>{info.tag}</span>
        <span className="tabular-nums text-[#B7FF00]">{duration}</span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <p
          className={`font-display whitespace-pre-line uppercase leading-[0.94] text-[#FFFFFF] ${
            isVertical ? 'text-4xl' : 'text-3xl md:text-4xl'
          }`}
        >
          {info.headline}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/55">
        <span>REPLACEABLE VIDEO</span>
        <span>CLICK TO PLAY / UPLOAD</span>
      </div>
    </div>
  );
}
