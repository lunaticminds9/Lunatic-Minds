import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Plus } from 'lucide-react';
import type { DesignFilterCategory, DesignProject } from '../data/portfolioConfig';
import { DesignPlaceholderArtwork } from './EditorialArtworks';
import {
  AnimatedSketchArrow,
  CollageSticker,
  MarkerUnderline,
  SketchAsterisk,
  SketchCircle,
  SketchSparkle,
  SketchStar,
  TapeStrip,
} from './HandDrawnDoodles';

interface DesignWorkSectionProps {
  projects: DesignProject[];
  onSelectProject: (project: DesignProject) => void;
  onAddProject: () => void;
}

const FILTERS: DesignFilterCategory[] = [
  'ALL',
  'BRANDING',
  'SOCIAL MEDIA',
  'ADVERTISING',
  'CREATIVE',
];

function getAsymmetricGridClass(
  aspect: DesignProject['aspect'],
  index: number,
  isFiltered: boolean
): string {
  if (isFiltered) {
    return aspect === 'landscape' ? 'md:col-span-7' : 'md:col-span-5';
  }
  switch (index % 6) {
    case 0:
      return 'md:col-span-7';
    case 1:
      return 'md:col-span-5';
    case 2:
      return 'md:col-span-6';
    case 3:
      return 'md:col-span-6';
    case 4:
      return 'md:col-span-5';
    case 5:
    default:
      return 'md:col-span-7';
  }
}

function getAspectClass(aspect: DesignProject['aspect']): string {
  if (aspect === 'landscape') return 'aspect-[16/10]';
  if (aspect === 'portrait') return 'aspect-[4/5]';
  return 'aspect-square';
}

const STICKER_CONFIG: Record<
  number,
  { label: string; tone: 'neon' | 'black' | 'white'; rotate: string }
> = {
  0: { label: 'FRESH WORK', tone: 'neon', rotate: '-3deg' },
  1: { label: 'SELECTED', tone: 'white', rotate: '2.5deg' },
  4: { label: 'MADE WITH PURPOSE', tone: 'neon', rotate: '-2deg' },
};

const HAND_NOTES: Record<number, string> = {
  0: 'Good design, good vibes.',
  2: 'More than just pixels.',
  5: 'Built on tight grids ->',
};

export function DesignWorkSection({
  projects,
  onSelectProject,
  onAddProject,
}: DesignWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<DesignFilterCategory>('ALL');

  const visibleProjects =
    activeFilter === 'ALL'
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  return (
    <section id="design-work" className="relative bg-[#FFFFFF] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Section Header with Sketchy Stars, Marker Highlight & Handwritten Note */}
        <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="relative inline-block font-ui text-xs font-semibold tracking-[0.2em] text-[#111111] uppercase">
                01 / SELECTED PROJECTS
              </span>
              <SketchStar
                stroke="#111111"
                fill="#B7FF00"
                className="pointer-events-auto h-6 w-6"
              />
            </div>

            <h2
              className="font-display relative mt-3 text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.9] tracking-tight text-[#111111] uppercase"
              style={{ textWrap: 'balance' }}
            >
              <span className="relative inline-block">
                GOOD DESIGN.
                <MarkerUnderline
                  stroke="#B7FF00"
                  className="absolute -bottom-1.5 left-0 h-3.5 w-full"
                />
              </span>
              <br />
              <span className="mt-1 inline-block bg-[#B7FF00] px-2.5">BOLD IDEAS.</span>
            </h2>
          </div>

          <div className="relative lg:col-span-5 lg:pb-1">
            <div className="hidden items-center gap-2 lg:flex">
              <span className="font-hand text-2xl font-bold text-[#111111]">
                Good design, good vibes.
              </span>
              <AnimatedSketchArrow
                variant="curve-right"
                stroke="#111111"
                className="h-10 w-20"
              />
            </div>
            <p className="font-body mt-2 text-base leading-relaxed text-[#111111]/75">
              From brand identities to scroll-stopping creatives, every design is an opportunity to
              tell a story.
            </p>
          </div>
        </div>

        {/* Filter Bar + Add Slot Action */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#111111]/15 py-4">
          <div
            role="tablist"
            aria-label="Filter design work by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`font-ui cursor-pointer border-2 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] ${
                    active
                      ? 'border-[#111111] bg-[#B7FF00] text-[#111111] shadow-[3px_3px_0px_#111111]'
                      : 'border-[#111111]/15 bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onAddProject}
            className="font-ui inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#111111] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold tracking-wider text-[#111111] uppercase whitespace-nowrap shrink-0 transition-all hover:bg-[#111111] hover:text-[#FFFFFF] hover:shadow-[3px_3px_0px_#B7FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Design Slot
          </button>
        </div>

        {/* Asymmetric Editorial Gallery with Collage Stickers, Tape & Doodle Notes */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 md:items-start">
          {visibleProjects.map((project, index) => {
            const colClass = getAsymmetricGridClass(
              project.aspect,
              index,
              activeFilter !== 'ALL'
            );
            const aspectClass = getAspectClass(project.aspect);
            const sticker = STICKER_CONFIG[index];
            const handNote = HAND_NOTES[index];
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex flex-col ${colClass}`}
              >
                {/* Optional Handwritten Note + Arrow Above Card */}
                {handNote && (
                  <div className="mb-2.5 flex items-center gap-2 pl-1">
                    <span className="font-hand text-xl font-bold text-[#111111]">{handNote}</span>
                    {index === 0 && (
                      <AnimatedSketchArrow
                        variant="wavy-down"
                        stroke="#111111"
                        className="hidden h-8 w-8 md:block"
                      />
                    )}
                  </div>
                )}

                {/* Main Aligned Portfolio Card */}
                <div className="group relative flex flex-col border-2 border-[#111111] bg-[#FFFFFF] transition-all duration-150 hover:shadow-[8px_8px_0px_#B7FF00]">
                  {/* Collage Tape Strip on Card Top Corner */}
                  {index % 2 === 0 && (
                    <TapeStrip
                      tone="neon"
                      className="absolute -top-2.5 left-5 z-20 -rotate-6 hidden sm:block"
                    />
                  )}

                  {/* Slightly Rotated Decorative Sticker (never obscures card image center) */}
                  {sticker && (
                    <div className="absolute -top-3.5 right-4 z-20 hidden sm:block">
                      <CollageSticker
                        label={sticker.label}
                        tone={sticker.tone}
                        rotate={sticker.rotate}
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#111111]"
                  >
                    {/* Preview Container */}
                    <div className={`relative w-full overflow-hidden bg-[#111111] ${aspectClass}`}>
                      {project.imageUrl ? (
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                          <DesignPlaceholderArtwork
                            variant={project.placeholderVariant}
                            title={project.title}
                            category={project.category}
                          />
                        </div>
                      )}

                      {/* Hover Reveal: Doodle Sparkle + Arrow Indicator */}
                      <div className="pointer-events-none absolute right-4 bottom-4 flex items-center gap-2 opacity-0 transition-all duration-200 group-hover:opacity-100">
                        <SketchSparkle
                          fill="#B7FF00"
                          stroke="#111111"
                          className="h-8 w-8"
                        />
                        <span className="flex h-10 w-10 items-center justify-center border-2 border-[#111111] bg-[#B7FF00] text-[#111111]">
                          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-4 font-ui text-[11px] font-semibold tracking-widest uppercase">
                          <div className="flex items-center gap-2.5">
                            {/* Hand-drawn circle around project number */}
                            <span className="relative inline-flex items-center justify-center px-1.5 py-0.5 tabular-nums text-[#111111]">
                              {indexLabel}
                              <SketchCircle
                                stroke="#B7FF00"
                                className="absolute -inset-1 h-[130%] w-[130%]"
                              />
                            </span>
                            <span className="bg-[#B7FF00]/70 px-1.5 py-0.5 text-[#111111]">
                              {project.category}
                            </span>
                          </div>
                          <span className="tabular-nums text-[#111111]/55">{project.year}</span>
                        </div>

                        <div className="mt-3 flex items-start justify-between gap-3">
                          <h3 className="font-display text-2xl tracking-tight text-[#111111] uppercase transition-transform duration-200 group-hover:translate-x-1 md:text-3xl">
                            {project.title}
                          </h3>
                          <SketchAsterisk
                            stroke="#111111"
                            className="mt-1 h-5 w-5 shrink-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                          />
                        </div>

                        <p className="font-body mt-2.5 text-sm leading-relaxed text-[#111111]/75">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-[#111111]/12 pt-4 font-ui text-[11px] font-semibold tracking-wider text-[#111111]/60 uppercase">
                        <span>{project.deliverables}</span>
                        <span className="font-hand text-lg font-bold normal-case text-[#111111] group-hover:underline">
                          Inspect piece ↗
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
