import { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Plus } from 'lucide-react';
import type { VideoFilterCategory, VideoProject } from '../data/portfolioConfig';
import { VideoPlaceholderArtwork } from './EditorialArtworks';
import {
  AnimatedSketchArrow,
  CollageSticker,
  MarkerUnderline,
  SketchScribble,
  SketchSparkle,
  SketchSpeedLines,
  SketchStar,
  TornPaperEdge,
} from './HandDrawnDoodles';

interface VideoWorkSectionProps {
  videos: VideoProject[];
  onSelectVideo: (video: VideoProject) => void;
  onAddVideo: () => void;
}

const VIDEO_FILTERS: { label: string; value: VideoFilterCategory }[] = [
  { label: 'ALL', value: 'ALL' },
  { label: 'REELS & SOCIAL', value: 'REELS' },
  { label: 'COMMERCIAL & PROMO', value: 'COMMERCIAL' },
  { label: 'CINEMATIC', value: 'CINEMATIC' },
];

export function VideoWorkSection({
  videos,
  onSelectVideo,
  onAddVideo,
}: VideoWorkSectionProps) {
  const [activeFilter, setActiveFilter] = useState<VideoFilterCategory>('ALL');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const visibleVideos =
    activeFilter === 'ALL'
      ? videos
      : videos.filter((v) => v.filterGroup === activeFilter);

  return (
    <section id="video-work" className="relative bg-[#111111] text-[#FFFFFF]">
      {/* Torn-Paper Collage Transition From White Design Section */}
      <TornPaperEdge topColor="#FFFFFF" bottomColor="#111111" />

      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
        {/* Section Header with Motion Doodles, Speed Lines & Marker Words */}
        <div className="relative grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="relative lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-ui text-xs font-semibold tracking-[0.2em] text-[#B7FF00] uppercase">
                02 / MOTION &amp; STORIES
              </p>
              <CollageSticker label="IN MOTION" tone="neon" rotate="-2.5deg" />
              <SketchStar
                stroke="#B7FF00"
                fill="none"
                className="pointer-events-auto hidden h-6 w-6 sm:block"
              />
            </div>

            <div className="relative mt-4 flex items-center gap-4">
              <h2
                className="font-display text-[clamp(2.75rem,6vw,5.25rem)] leading-[0.9] tracking-tight text-[#FFFFFF] uppercase"
                style={{ textWrap: 'balance' }}
              >
                DESIGNED TO{' '}
                <span className="relative inline-block text-[#B7FF00]">
                  MOVE.
                  <MarkerUnderline
                    stroke="#FFFFFF"
                    className="absolute -bottom-1.5 left-0 h-3 w-full"
                  />
                </span>
              </h2>

              <SketchSpeedLines
                stroke="#B7FF00"
                className="hidden h-12 w-20 md:block"
              />
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:pb-1">
            <div className="mb-2 hidden items-center gap-3 lg:flex">
              <span className="font-marker text-lg tracking-wider text-[#B7FF00] uppercase">
                ACTION!
              </span>
              <SketchScribble stroke="#B7FF00" className="h-6 w-24" />
              <span className="font-hand text-2xl text-[#FFFFFF]">Creativity in motion.</span>
            </div>
            <p className="font-ui text-xs font-semibold tracking-[0.16em] text-[#FFFFFF] uppercase">
              MORE THAN EDITING. VISUAL STORYTELLING.
            </p>
            <p className="font-body mt-2.5 text-base leading-relaxed text-[#FFFFFF]/75">
              Bringing ideas to life through engaging edits, dynamic storytelling, and impactful
              motion.
            </p>
          </div>
        </div>

        {/* Filter Bar + Add Video Slot */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-[#FFFFFF]/15 py-4">
          <div
            role="tablist"
            aria-label="Filter video work"
            className="flex flex-wrap items-center gap-2"
          >
            {VIDEO_FILTERS.map((filter) => {
              const active = activeFilter === filter.value;
              return (
                <button
                  key={filter.value}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.value)}
                  className={`font-ui cursor-pointer border-2 px-3.5 py-2 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7FF00] ${
                    active
                      ? 'border-[#B7FF00] bg-[#B7FF00] text-[#111111] shadow-[3px_3px_0px_#FFFFFF]'
                      : 'border-[#FFFFFF]/25 bg-transparent text-[#FFFFFF] hover:border-[#B7FF00]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-1.5 md:flex">
              <span className="font-marker text-xs tracking-widest text-[#B7FF00] uppercase">
                PLAY
              </span>
              <AnimatedSketchArrow
                variant="curve-right"
                stroke="#B7FF00"
                className="h-7 w-14"
              />
            </div>

            <button
              type="button"
              onClick={onAddVideo}
              className="font-ui inline-flex cursor-pointer items-center gap-1.5 border-2 border-[#FFFFFF]/35 bg-transparent px-3.5 py-2 text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase whitespace-nowrap shrink-0 transition-all hover:border-[#B7FF00] hover:bg-[#B7FF00] hover:text-[#111111] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B7FF00]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Video Slot
            </button>
          </div>
        </div>

        {/* Mixed-Format Video Gallery (9:16 Reels + 16:9 Widescreen) */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-12 md:items-stretch">
          {visibleVideos.map((video, idx) => {
            const isVertical = video.aspectRatio === '9:16';
            const isHovered = hoveredId === video.id;

            return (
              <motion.article
                key={video.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`group relative flex flex-col border-2 border-[#FFFFFF]/20 bg-[#111111] transition-all duration-150 hover:border-[#B7FF00] hover:shadow-[8px_8px_0px_#B7FF00] ${
                  isVertical ? 'md:col-span-4' : 'md:col-span-8'
                }`}
              >
                {/* Decorative Speed Lines Outside Card Edge on Select Cards */}
                {idx === 1 && (
                  <SketchSpeedLines
                    stroke="#B7FF00"
                    className="pointer-events-none absolute -top-7 right-6 hidden h-8 w-16 md:block"
                  />
                )}

                <button
                  type="button"
                  onClick={() => onSelectVideo(video)}
                  className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B7FF00]"
                >
                  {/* Video Preview Frame */}
                  <div
                    className={`relative w-full overflow-hidden bg-[#111111] ${
                      isVertical ? 'aspect-[9/16] max-h-[520px]' : 'aspect-[16/9]'
                    }`}
                  >
                    {video.videoUrl ? (
                      <video
                        src={video.videoUrl}
                        poster={video.posterUrl || undefined}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        ref={(el) => {
                          if (!el) return;
                          if (isHovered) {
                            el.play().catch(() => {});
                          } else {
                            el.pause();
                          }
                        }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
                        <VideoPlaceholderArtwork
                          variant={video.placeholderVariant}
                          aspectRatio={video.aspectRatio}
                          duration={video.duration}
                        />
                      </div>
                    )}

                    {/* Subtle dark scrim */}
                    <div className="pointer-events-none absolute inset-0 bg-[#111111]/20 transition-opacity duration-200 group-hover:bg-[#111111]/45" />

                    {/* Center Hand-Drawn Play Frame + Neon Green Play Button */}
                    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                      <div className="relative flex items-center justify-center">
                        {/* Hand-drawn sketch ring around play button */}
                        <svg
                          viewBox="0 0 88 88"
                          className="absolute -inset-3 h-22 w-22 opacity-80 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M44 6 C68 5, 83 22, 82 45 C81 67, 65 83, 43 82 C20 81, 6 65, 7 43 C8 22, 23 8, 41 7"
                            stroke="#B7FF00"
                            strokeWidth="2.4"
                            strokeDasharray="6 5"
                            strokeLinecap="round"
                          />
                        </svg>
                        <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#111111] bg-[#B7FF00] text-[#111111] transition-transform duration-200 group-hover:scale-110">
                          <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    {/* Top Meta Labels */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2 font-ui text-[10px] font-semibold tracking-widest uppercase">
                      <span className="border border-[#FFFFFF]/30 bg-[#111111]/85 px-2 py-1 text-[#FFFFFF]">
                        {video.aspectRatio}
                      </span>
                      <span className="tabular-nums border border-[#111111] bg-[#B7FF00] px-2 py-1 text-[#111111]">
                        {video.duration}
                      </span>
                    </div>

                    {/* Bottom-right Marker "PLAY" reveal on hover */}
                    <span className="font-marker pointer-events-none absolute right-4 bottom-3 text-sm tracking-wider text-[#B7FF00] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      PLAY REEL →
                    </span>
                  </div>

                  {/* Card Footer Info */}
                  <div className="flex flex-1 flex-col justify-between border-t border-[#FFFFFF]/15 p-5 md:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="bg-[#B7FF00] px-2 py-0.5 font-ui text-[10px] font-semibold tracking-widest text-[#111111] uppercase">
                          {video.category}
                        </span>
                        <SketchSparkle
                          fill="#B7FF00"
                          stroke="#111111"
                          className="h-5 w-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                        />
                      </div>

                      <h3 className="font-display mt-3 text-2xl tracking-tight text-[#FFFFFF] uppercase transition-colors group-hover:text-[#B7FF00]">
                        {video.title}
                      </h3>
                      <p className="font-body mt-2 text-sm leading-relaxed text-[#FFFFFF]/70">
                        {video.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#FFFFFF]/12 pt-3 font-ui text-[11px] font-semibold tracking-wider text-[#FFFFFF]/60 uppercase">
                      <span>{video.videoUrl ? 'Play Uploaded Video' : 'Click to Play or Upload'}</span>
                      <span className="font-marker text-xs text-[#B7FF00]">WATCH →</span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Torn-Paper Collage Transition Back to White Contact Section */}
      <TornPaperEdge topColor="#111111" bottomColor="#FFFFFF" />
    </section>
  );
}
