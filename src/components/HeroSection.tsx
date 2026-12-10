import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Pencil, Upload } from 'lucide-react';
import type { PortfolioIdentity } from '../data/portfolioConfig';
import {
  AnimatedSketchArrow,
  CollageSticker,
  MarkerUnderline,
  SketchAsterisk,
  SketchCircle,
  SketchLightning,
  SketchSparkle,
  SketchStar,
  TapeStrip,
} from './HandDrawnDoodles';

interface HeroSectionProps {
  identity: PortfolioIdentity;
  onUpdateIdentity: (patch: Partial<PortfolioIdentity>) => void;
}

export function HeroSection({ identity, onUpdateIdentity }: HeroSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(identity.name);

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateIdentity({ portraitUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const commitName = () => {
    const trimmed = nameDraft.trim().toUpperCase();
    if (trimmed) {
      onUpdateIdentity({ name: trimmed, wordmark: trimmed });
    } else {
      setNameDraft(identity.name);
    }
    setEditingName(false);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#111111]/12 bg-[#FFFFFF] py-14 md:py-20 lg:py-24"
    >
      {/* Subtle right-side dot matrix */}
      <div
        aria-hidden="true"
        className="bg-swiss-dots pointer-events-none absolute top-0 right-0 h-full w-1/2 opacity-60"
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN: Expressive Sketchbook Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Kicker + Sticker Badge */}
              <div className="flex flex-wrap items-center gap-4">
                <span className="font-ui text-xs font-semibold tracking-[0.2em] text-[#111111] uppercase">
                  HELLO, I&apos;M
                </span>
                <CollageSticker label="CREATIVE MIND AT WORK" tone="neon" rotate="-2deg" />
                <span className="hidden font-hand text-xl font-bold text-[#111111] sm:inline-block">
                  Ideas into reality.
                </span>
              </div>

              {/* Oversized Anton Headline with Asterisks, Hand-Drawn Circle & Underline */}
              <div className="relative mt-6">
                <SketchAsterisk
                  stroke="#111111"
                  className="pointer-events-auto absolute -top-5 -left-6 hidden h-8 w-8 md:block"
                />
                <SketchSparkle
                  fill="#B7FF00"
                  stroke="#111111"
                  className="pointer-events-auto absolute top-2 right-10 hidden h-9 w-9 lg:block"
                />

                <h1
                  className="font-display text-[clamp(3.6rem,8.5vw,7.25rem)] leading-[0.88] tracking-tight text-[#111111] uppercase"
                  style={{ textWrap: 'balance' }}
                >
                  CREATIVITY
                  <br />
                  <span className="relative inline-block px-1">
                    MEETS
                    <SketchCircle
                      stroke="#B7FF00"
                      className="absolute -inset-x-3 -inset-y-2 h-[122%] w-[114%]"
                    />
                  </span>{' '}
                  <span className="relative inline-block">
                    PURPOSE.
                    <MarkerUnderline
                      stroke="#B7FF00"
                      className="absolute -bottom-2 left-0 h-4 w-full"
                    />
                  </span>
                </h1>

                <SketchAsterisk
                  stroke="#B7FF00"
                  className="pointer-events-auto mt-2 hidden h-7 w-7 md:inline-block"
                />
              </div>

              {/* Name & Professional Title with Marker Underline */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {editingName ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={nameDraft}
                      onChange={(e) => setNameDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') commitName();
                        if (e.key === 'Escape') {
                          setNameDraft(identity.name);
                          setEditingName(false);
                        }
                      }}
                      aria-label="Edit your portfolio name"
                      autoFocus
                      className="font-display border-b-2 border-[#111111] bg-[#B7FF00]/30 px-2 py-0.5 text-2xl uppercase text-[#111111] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={commitName}
                      className="font-ui cursor-pointer border border-[#111111] bg-[#111111] px-2.5 py-1 text-xs font-semibold text-[#FFFFFF] hover:bg-[#B7FF00] hover:text-[#111111]"
                    >
                      SAVE
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <span className="font-display text-2xl tracking-wide text-[#111111] uppercase md:text-3xl">
                      {identity.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setNameDraft(identity.name);
                        setEditingName(true);
                      }}
                      title="Customize your name"
                      aria-label="Customize your name"
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-[#111111]/15 text-[#111111]/60 transition-colors hover:border-[#111111] hover:bg-[#B7FF00] hover:text-[#111111]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <span className="text-[#111111]/30" aria-hidden="true">
                  /
                </span>

                <span className="relative inline-block font-ui text-xs font-semibold tracking-[0.18em] text-[#111111] uppercase md:text-sm">
                  {identity.title}
                  <MarkerUnderline
                    stroke="#B7FF00"
                    className="absolute -bottom-2 left-0 h-2.5 w-full"
                  />
                </span>
              </div>

              {/* Description + Floating Handwritten Note */}
              <div className="relative mt-6 flex flex-wrap items-end justify-between gap-4">
                <p className="font-body max-w-xl text-base leading-relaxed text-[#111111]/80 md:text-lg">
                  I turn ideas into powerful visuals and stories that make brands impossible to
                  ignore.
                </p>

                {/* Large Hand-Drawn Arrow Pointing Toward Portrait on Desktop */}
                <div className="hidden items-center gap-2 lg:flex">
                  <span className="font-hand -rotate-4 text-2xl font-bold text-[#111111]">
                    Made with passion
                  </span>
                  <AnimatedSketchArrow
                    variant="loop-right"
                    stroke="#111111"
                    className="h-14 w-28"
                  />
                </div>
              </div>
            </div>

            {/* CTAs & Location */}
            <div className="mt-9 flex flex-col gap-7">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#design-work"
                  className="font-ui group inline-flex items-center gap-2 border-2 border-[#111111] bg-[#111111] px-6 py-3.5 text-xs font-semibold tracking-widest text-[#FFFFFF] uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#B7FF00] hover:text-[#111111] hover:shadow-[4px_4px_0px_#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                >
                  EXPLORE MY WORK
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contact"
                  className="font-ui inline-flex items-center gap-2 border-2 border-[#111111] bg-[#FFFFFF] px-6 py-3.5 text-xs font-semibold tracking-widest text-[#111111] uppercase whitespace-nowrap shrink-0 transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#B7FF00] hover:shadow-[4px_4px_0px_#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                >
                  LET&apos;S CONNECT
                </a>

                <SketchLightning
                  fill="#B7FF00"
                  stroke="#111111"
                  className="hidden h-9 w-7 md:block"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/12 pt-5">
                <span className="font-ui text-[11px] font-semibold tracking-[0.2em] text-[#111111]/70 uppercase">
                  {identity.location}
                </span>
                <span className="font-ui border border-[#111111] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold tracking-widest text-[#111111] uppercase">
                  IDEAS INTO IMPACT.
                </span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Portrait + Neon Green Organic Blob, Tape, Stars & Handwritten Arrow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            <div className="relative w-full max-w-[440px] py-6">
              {/* Loose Neon Green Organic Blob & Sketch Doodles Behind Portrait */}
              <svg
                viewBox="0 0 430 500"
                className="pointer-events-none absolute -top-5 -right-7 -z-0 h-[108%] w-[112%]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M78 78 C142 12, 298 6, 368 82 C434 152, 412 326, 342 406 C272 486, 114 476, 52 396 C-12 314, 14 146, 78 78 Z"
                  fill="#B7FF00"
                />
                {/* Hand-drawn organic outline offset */}
                <path
                  d="M68 88 C134 22, 288 18, 358 92 C418 158, 398 318, 330 396"
                  stroke="#111111"
                  strokeWidth="2.2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
              </svg>

              {/* Corner Stars & Sparkles (unobstructed outside portrait face) */}
              <SketchStar
                stroke="#111111"
                fill="#FFFFFF"
                className="pointer-events-auto absolute top-4 -left-5 z-20 hidden h-9 w-9 md:block"
              />
              <SketchSparkle
                fill="#111111"
                stroke="#B7FF00"
                className="pointer-events-auto absolute -right-4 bottom-12 z-20 hidden h-10 w-10 md:block"
              />

              {/* Handwritten Annotation + Curved Arrow */}
              <div className="relative z-20 mb-2 flex items-center justify-end gap-1.5 pr-2">
                <span className="font-hand -rotate-3 text-2xl font-bold text-[#111111]">
                  Made to create.
                </span>
                <AnimatedSketchArrow
                  variant="wavy-down"
                  stroke="#111111"
                  className="h-12 w-12"
                />
              </div>

              {/* Actual Uploaded Portrait Frame with Scrapbook Masking Tape Corners */}
              <div className="relative z-10 aspect-[4/5] w-full overflow-visible border-2 border-[#111111] bg-[#FFFFFF] shadow-[10px_10px_0px_#111111]">
                <TapeStrip
                  tone="paper"
                  className="absolute -top-3 -left-4 z-30 -rotate-12"
                />
                <TapeStrip
                  tone="neon"
                  className="absolute -top-2.5 right-6 z-30 rotate-6 hidden sm:block"
                />

                <div className="relative h-full w-full overflow-hidden">
                  {identity.portraitUrl ? (
                    <img
                      src={identity.portraitUrl}
                      alt={identity.portraitAlt}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between bg-[#111111] p-7 text-[#FFFFFF]">
                      <div className="flex items-center justify-between font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/65">
                        <span>PORTRAIT FRAME · 4:5</span>
                        <span className="text-[#B7FF00]">ACTUAL PHOTO SLOT</span>
                      </div>

                      <div className="my-auto flex flex-col items-center text-center">
                        <svg
                          viewBox="0 0 120 120"
                          className="h-28 w-28 text-[#FFFFFF]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <circle
                            cx="60"
                            cy="42"
                            r="20"
                            stroke="#B7FF00"
                            strokeWidth="2.5"
                          />
                          <path
                            d="M24 104 C24 80, 96 80, 96 104"
                            stroke="#FFFFFF"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <rect
                            x="8"
                            y="8"
                            width="104"
                            height="104"
                            stroke="#FFFFFF"
                            strokeOpacity="0.2"
                            strokeDasharray="4 4"
                          />
                        </svg>
                        <p className="font-display mt-4 text-2xl tracking-wide uppercase">
                          YOUR PORTRAIT HERE
                        </p>
                        <p className="font-body mt-2 max-w-[240px] text-xs leading-relaxed text-[#FFFFFF]/70">
                          Upload your actual photograph directly. Your face and identity stay 100%
                          authentic.
                        </p>
                      </div>

                      <div className="border-t border-[#FFFFFF]/15 pt-4 font-ui text-[10px] tracking-widest uppercase text-[#FFFFFF]/55">
                        JPG / PNG / WEBP · STORED LOCALLY
                      </div>
                    </div>
                  )}

                  {/* Upload Portrait Trigger */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePortraitUpload}
                    className="hidden"
                    aria-label="Upload your portrait photograph"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="font-ui absolute right-3 bottom-3 inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#111111] bg-[#B7FF00] px-3 py-2 text-[11px] font-semibold tracking-wider text-[#111111] uppercase shadow-[3px_3px_0px_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {identity.portraitUrl ? 'Replace Portrait' : 'Upload Portrait'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
