import { useEffect, useRef, useState } from 'react';
import { Check, Pencil, Trash2, Upload, X } from 'lucide-react';
import type {
  VideoCategoryLabel,
  VideoFilterCategory,
  VideoProject,
} from '../data/portfolioConfig';
import { VideoPlaceholderArtwork } from './EditorialArtworks';

interface VideoPlayerModalProps {
  video: VideoProject | null;
  canDelete: boolean;
  onClose: () => void;
  onUpdateVideo: (updated: VideoProject) => void;
  onDeleteVideo: (id: string) => void;
}

const VIDEO_CATEGORIES: { label: VideoCategoryLabel; group: Exclude<VideoFilterCategory, 'ALL'> }[] = [
  { label: 'Instagram Reels', group: 'REELS' },
  { label: 'Food & Restaurant Videos', group: 'REELS' },
  { label: 'Social Media Campaigns', group: 'REELS' },
  { label: 'Brand Promotional Videos', group: 'COMMERCIAL' },
  { label: 'Product Advertisements', group: 'COMMERCIAL' },
  { label: 'Cinematic Videos', group: 'CINEMATIC' },
];

export function VideoPlayerModal({
  video,
  canDelete,
  onClose,
  onUpdateVideo,
  onDeleteVideo,
}: VideoPlayerModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<VideoCategoryLabel>('Instagram Reels');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'9:16' | '16:9'>('16:9');
  const [videoUrlInput, setVideoUrlInput] = useState('');

  useEffect(() => {
    if (!video) return;
    setIsEditing(false);
    setTitle(video.title);
    setCategory(video.category);
    setDescription(video.description);
    setDuration(video.duration);
    setAspectRatio(video.aspectRatio);
    setVideoUrlInput(video.videoUrl);
  }, [video]);

  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  if (!video) return null;

  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setVideoUrlInput(objectUrl);
    onUpdateVideo({ ...video, videoUrl: objectUrl });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = VIDEO_CATEGORIES.find((c) => c.label === category);
    onUpdateProjectSafe({
      ...video,
      title: title.trim() || video.title,
      category,
      filterGroup: matched?.group ?? video.filterGroup,
      description: description.trim() || video.description,
      duration: duration.trim() || video.duration,
      aspectRatio,
      videoUrl: videoUrlInput.trim(),
    });
    setIsEditing(false);
  };

  function onUpdateProjectSafe(next: VideoProject) {
    onUpdateVideo(next);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/90 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[#B7FF00] bg-[#111111] text-[#FFFFFF] shadow-[12px_12px_0px_#FFFFFF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#FFFFFF]/15 px-6 py-4">
          <div className="flex items-center gap-3 font-ui text-xs font-semibold tracking-widest uppercase">
            <span className="bg-[#B7FF00] px-2 py-0.5 text-[#111111]">{video.category}</span>
            <span className="tabular-nums text-[#FFFFFF]/70">{video.duration}</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/quicktime,video/*"
              onChange={handleVideoFileUpload}
              className="hidden"
              aria-label="Upload video file"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#B7FF00] bg-[#B7FF00] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#111111] uppercase transition-colors hover:bg-[#FFFFFF]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Video
            </button>
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#FFFFFF]/30 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#FFFFFF] uppercase transition-colors hover:border-[#B7FF00]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {isEditing ? 'Player View' : 'Edit Info'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#FFFFFF]/30 bg-[#FFFFFF] text-[#111111] transition-colors hover:bg-[#B7FF00]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Video Stage */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-center overflow-hidden border border-[#FFFFFF]/20 bg-[#050505]">
                {video.videoUrl ? (
                  <video
                    key={video.videoUrl}
                    src={video.videoUrl}
                    poster={video.posterUrl || undefined}
                    controls
                    autoPlay
                    playsInline
                    className={`w-full bg-[#111111] ${
                      video.aspectRatio === '9:16' ? 'max-h-[62vh] object-contain' : 'aspect-video'
                    }`}
                  />
                ) : (
                  <div
                    className={`w-full ${
                      video.aspectRatio === '9:16' ? 'mx-auto max-w-[320px] aspect-[9/16]' : 'aspect-video'
                    }`}
                  >
                    <VideoPlaceholderArtwork
                      variant={video.placeholderVariant}
                      aspectRatio={video.aspectRatio}
                      duration={video.duration}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Info or Editor */}
            <div className="flex flex-col justify-between lg:col-span-5">
              {isEditing ? (
                <form onSubmit={handleSave} className="space-y-4">
                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                      Video Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as VideoCategoryLabel)}
                        className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-2.5 py-2 text-xs text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                      >
                        {VIDEO_CATEGORIES.map((item) => (
                          <option key={item.label} value={item.label}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                        Aspect Ratio
                      </label>
                      <select
                        value={aspectRatio}
                        onChange={(e) => setAspectRatio(e.target.value as '9:16' | '16:9')}
                        className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-2.5 py-2 text-xs text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                      >
                        <option value="9:16">9:16 Vertical Reel</option>
                        <option value="16:9">16:9 Widescreen</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        placeholder="00:45"
                        className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-3 py-2 text-xs text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                        Direct Video URL
                      </label>
                      <input
                        type="url"
                        value={videoUrlInput}
                        onChange={(e) => setVideoUrlInput(e.target.value)}
                        placeholder="https://.../reel.mp4"
                        className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-3 py-2 text-xs text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase text-[#FFFFFF]/80">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="font-body mt-1.5 w-full border border-[#FFFFFF]/25 bg-[#111111] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#B7FF00] focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteVideo(video.id);
                          onClose();
                        }}
                        className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#FFFFFF]/30 px-3 py-2 text-xs font-semibold text-[#FFFFFF] hover:border-[#B7FF00] hover:text-[#B7FF00]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    )}

                    <button
                      type="submit"
                      className="font-ui ml-auto inline-flex cursor-pointer items-center gap-1.5 border border-[#B7FF00] bg-[#B7FF00] px-4 py-2 text-xs font-semibold tracking-wider text-[#111111] uppercase hover:bg-[#FFFFFF]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <h3
                    id="video-modal-title"
                    className="font-display text-3xl leading-none tracking-tight text-[#FFFFFF] uppercase md:text-4xl"
                  >
                    {video.title}
                  </h3>
                  <p className="font-body mt-4 text-base leading-relaxed text-[#FFFFFF]/75">
                    {video.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-[#FFFFFF]/15 pt-5 font-ui text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#FFFFFF]/55 uppercase">
                        Category
                      </dt>
                      <dd className="font-semibold text-[#B7FF00]">{video.category}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#FFFFFF]/55 uppercase">
                        Format
                      </dt>
                      <dd className="font-medium text-[#FFFFFF]">{video.aspectRatio}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#FFFFFF]/55 uppercase">
                        Duration
                      </dt>
                      <dd className="tabular-nums font-medium text-[#FFFFFF]">{video.duration}</dd>
                    </div>
                  </dl>

                  {!video.videoUrl && (
                    <div className="mt-8 border border-[#B7FF00]/40 bg-[#FFFFFF]/5 p-4">
                      <p className="font-ui text-xs leading-relaxed text-[#FFFFFF]/85">
                        This is a replaceable video slot. Click{' '}
                        <span className="font-semibold text-[#B7FF00]">Upload Video</span> above to
                        preview your own MP4/WebM cut with standard playback controls, or set{' '}
                        <code className="text-[#B7FF00]">videoUrl</code> in{' '}
                        <code>src/data/portfolioConfig.ts</code>.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
