import { useEffect, useRef, useState } from 'react';
import { Check, Pencil, Trash2, Upload, X } from 'lucide-react';
import type {
  DesignAspect,
  DesignCategoryLabel,
  DesignFilterCategory,
  DesignProject,
} from '../data/portfolioConfig';
import { DesignPlaceholderArtwork } from './EditorialArtworks';

interface DesignLightboxModalProps {
  project: DesignProject | null;
  canDelete: boolean;
  onClose: () => void;
  onUpdateProject: (updated: DesignProject) => void;
  onDeleteProject: (id: string) => void;
}

const DESIGN_CATEGORIES: { label: DesignCategoryLabel; group: Exclude<DesignFilterCategory, 'ALL'> }[] = [
  { label: 'Brand Identity', group: 'BRANDING' },
  { label: 'Logo Design', group: 'BRANDING' },
  { label: 'Digital Branding', group: 'BRANDING' },
  { label: 'Restaurant & Food Designs', group: 'BRANDING' },
  { label: 'Social Media Creatives', group: 'SOCIAL MEDIA' },
  { label: 'Marketing Creatives', group: 'ADVERTISING' },
  { label: 'Advertising Campaigns', group: 'ADVERTISING' },
  { label: 'Creative Photo Manipulation', group: 'CREATIVE' },
];

export function DesignLightboxModal({
  project,
  canDelete,
  onClose,
  onUpdateProject,
  onDeleteProject,
}: DesignLightboxModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DesignCategoryLabel>('Brand Identity');
  const [description, setDescription] = useState('');
  const [deliverables, setDeliverables] = useState('');
  const [aspect, setAspect] = useState<DesignAspect>('landscape');
  const [imageUrlInput, setImageUrlInput] = useState('');

  useEffect(() => {
    if (!project) return;
    setIsEditing(false);
    setTitle(project.title);
    setCategory(project.category);
    setDescription(project.description);
    setDeliverables(project.deliverables);
    setAspect(project.aspect);
    setImageUrlInput(project.imageUrl);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const next = { ...project, imageUrl: reader.result };
        setImageUrlInput(reader.result);
        onUpdateProject(next);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = DESIGN_CATEGORIES.find((c) => c.label === category);
    onUpdateProject({
      ...project,
      title: title.trim() || project.title,
      category,
      filterGroup: matched?.group ?? project.filterGroup,
      description: description.trim() || project.description,
      deliverables: deliverables.trim() || project.deliverables,
      aspect,
      imageUrl: imageUrlInput.trim(),
    });
    setIsEditing(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="design-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/85 p-4 backdrop-blur-xs md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border-2 border-[#111111] bg-[#FFFFFF] text-[#111111] shadow-[12px_12px_0px_#B7FF00]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#111111]/15 px-6 py-4">
          <div className="flex items-center gap-3 font-ui text-xs font-semibold tracking-widest uppercase">
            <span className="bg-[#B7FF00] px-2 py-0.5 text-[#111111]">{project.category}</span>
            <span className="tabular-nums text-[#111111]/60">{project.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Upload project image"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#111111] bg-[#B7FF00] px-3 py-1.5 text-xs font-semibold tracking-wider text-[#111111] uppercase transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              Upload Image
            </button>
            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#111111]/25 px-3 py-1.5 text-xs font-semibold tracking-wider text-[#111111] uppercase transition-colors hover:border-[#111111]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              {isEditing ? 'View Mode' : 'Edit Info'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project preview"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#111111] bg-[#111111] text-[#FFFFFF] transition-colors hover:bg-[#B7FF00] hover:text-[#111111]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Media Frame */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#111111] bg-[#111111]">
                {project.imageUrl ? (
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="max-h-[60vh] w-full object-contain bg-[#111111]"
                  />
                ) : (
                  <div className="aspect-[4/3] w-full">
                    <DesignPlaceholderArtwork
                      variant={project.placeholderVariant}
                      title={project.title}
                      category={project.category}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Project Info or Quick Editor */}
            <div className="flex flex-col justify-between lg:col-span-5">
              {isEditing ? (
                <form onSubmit={handleSaveChanges} className="space-y-4">
                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                      Project Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="font-body mt-1.5 w-full border border-[#111111] px-3 py-2 text-sm focus:bg-[#B7FF00]/15 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value as DesignCategoryLabel)}
                        className="font-body mt-1.5 w-full border border-[#111111] bg-[#FFFFFF] px-2.5 py-2 text-xs focus:outline-none"
                      >
                        {DESIGN_CATEGORIES.map((item) => (
                          <option key={item.label} value={item.label}>
                            {item.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                        Grid Format
                      </label>
                      <select
                        value={aspect}
                        onChange={(e) => setAspect(e.target.value as DesignAspect)}
                        className="font-body mt-1.5 w-full border border-[#111111] bg-[#FFFFFF] px-2.5 py-2 text-xs focus:outline-none"
                      >
                        <option value="landscape">Landscape (16:10)</option>
                        <option value="square">Square (1:1)</option>
                        <option value="portrait">Vertical Poster (4:5)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="font-body mt-1.5 w-full border border-[#111111] px-3 py-2 text-sm focus:bg-[#B7FF00]/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                      Deliverables
                    </label>
                    <input
                      type="text"
                      value={deliverables}
                      onChange={(e) => setDeliverables(e.target.value)}
                      className="font-body mt-1.5 w-full border border-[#111111] px-3 py-2 text-sm focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-ui block text-[11px] font-semibold tracking-wider uppercase">
                      Or Paste Image URL
                    </label>
                    <input
                      type="url"
                      value={imageUrlInput}
                      onChange={(e) => setImageUrlInput(e.target.value)}
                      placeholder="https://... or /assets/..."
                      className="font-body mt-1.5 w-full border border-[#111111] px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProject(project.id);
                          onClose();
                        }}
                        className="font-ui inline-flex cursor-pointer items-center gap-1.5 border border-[#111111]/30 px-3 py-2 text-xs font-semibold text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remove
                      </button>
                    )}

                    <button
                      type="submit"
                      className="font-ui ml-auto inline-flex cursor-pointer items-center gap-1.5 border border-[#111111] bg-[#B7FF00] px-4 py-2 text-xs font-semibold tracking-wider text-[#111111] uppercase hover:bg-[#111111] hover:text-[#FFFFFF]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Save Changes
                    </button>
                  </div>
                </form>
              ) : (
                <div>
                  <h3
                    id="design-modal-title"
                    className="font-display text-3xl leading-none tracking-tight text-[#111111] uppercase md:text-4xl"
                  >
                    {project.title}
                  </h3>
                  <p className="font-body mt-4 text-base leading-relaxed text-[#111111]/80">
                    {project.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-[#111111]/15 pt-5 font-ui text-xs">
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#111111]/55 uppercase">
                        Category
                      </dt>
                      <dd className="font-semibold text-[#111111]">{project.category}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#111111]/55 uppercase">
                        Deliverables
                      </dt>
                      <dd className="text-right font-medium text-[#111111]">
                        {project.deliverables}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="font-semibold tracking-wider text-[#111111]/55 uppercase">
                        Format
                      </dt>
                      <dd className="font-medium uppercase text-[#111111]">{project.aspect}</dd>
                    </div>
                  </dl>

                  <p className="font-hand mt-8 text-xl text-[#111111]">
                    Tip: Use &ldquo;Upload Image&rdquo; or &ldquo;Edit Info&rdquo; above to swap in
                    your real design work anytime.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
