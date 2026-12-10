import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { DesignLightboxModal } from './components/DesignLightboxModal';
import { DesignWorkSection } from './components/DesignWorkSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { VideoWorkSection } from './components/VideoWorkSection';
import {
  INITIAL_DESIGN_PROJECTS,
  INITIAL_IDENTITY,
  INITIAL_SOCIAL_LINKS,
  INITIAL_VIDEO_PROJECTS,
  type DesignProject,
  type PortfolioIdentity,
  type VideoProject,
} from './data/portfolioConfig';

const STORAGE_KEYS = {
  identity: 'portfolio_identity_v1',
  designs: 'portfolio_designs_v1',
  videos: 'portfolio_videos_v1',
};

export default function App() {
  const [identity, setIdentity] = useState<PortfolioIdentity>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.identity);
      return saved ? { ...INITIAL_IDENTITY, ...JSON.parse(saved) } : INITIAL_IDENTITY;
    } catch {
      return INITIAL_IDENTITY;
    }
  });

  const [designProjects, setDesignProjects] = useState<DesignProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.designs);
      return saved ? (JSON.parse(saved) as DesignProject[]) : INITIAL_DESIGN_PROJECTS;
    } catch {
      return INITIAL_DESIGN_PROJECTS;
    }
  });

  const [videoProjects, setVideoProjects] = useState<VideoProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.videos);
      return saved ? (JSON.parse(saved) as VideoProject[]) : INITIAL_VIDEO_PROJECTS;
    } catch {
      return INITIAL_VIDEO_PROJECTS;
    }
  });

  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.identity, JSON.stringify(identity));
    } catch {
      // Ignore quota errors on large local image uploads
    }
  }, [identity]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.designs, JSON.stringify(designProjects));
    } catch {
      // Ignore quota errors
    }
  }, [designProjects]);

  useEffect(() => {
    try {
      // Avoid persisting temporary blob: object URLs across page reloads
      const serializable = videoProjects.map((v) => ({
        ...v,
        videoUrl: v.videoUrl.startsWith('blob:') ? '' : v.videoUrl,
      }));
      localStorage.setItem(STORAGE_KEYS.videos, JSON.stringify(serializable));
    } catch {
      // Ignore quota errors
    }
  }, [videoProjects]);

  const handleUpdateIdentity = (patch: Partial<PortfolioIdentity>) => {
    setIdentity((prev) => ({ ...prev, ...patch }));
  };

  const handleUpdateDesign = (updated: DesignProject) => {
    setDesignProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteDesign = (id: string) => {
    setDesignProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const handleAddDesignSlot = () => {
    const num = designProjects.length + 1;
    const newProject: DesignProject = {
      id: `design-${Date.now()}`,
      title: `Replaceable Project ${String(num).padStart(2, '0')} — Custom Slot`,
      category: 'Brand Identity',
      filterGroup: 'BRANDING',
      description: 'Upload your design image and customize the title, category, and deliverables.',
      aspect: 'square',
      imageUrl: '',
      year: String(new Date().getFullYear()),
      deliverables: 'Brand · Print · Digital',
      placeholderVariant: 'swiss-brand',
    };
    setDesignProjects((prev) => [...prev, newProject]);
    setSelectedDesignId(newProject.id);
  };

  const handleUpdateVideo = (updated: VideoProject) => {
    setVideoProjects((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
  };

  const handleDeleteVideo = (id: string) => {
    setVideoProjects((prev) => prev.filter((v) => v.id !== id));
  };

  const handleAddVideoSlot = () => {
    const num = videoProjects.length + 1;
    const newVideo: VideoProject = {
      id: `video-${Date.now()}`,
      title: `Replaceable Video ${String(num).padStart(2, '0')} — Custom Slot`,
      category: 'Instagram Reels',
      filterGroup: 'REELS',
      description: 'Upload an MP4/WebM cut or link a direct video URL to showcase your edit.',
      aspectRatio: '9:16',
      duration: '00:30',
      videoUrl: '',
      posterUrl: '',
      placeholderVariant: 'reel-kinetic',
    };
    setVideoProjects((prev) => [...prev, newVideo]);
    setSelectedVideoId(newVideo.id);
  };

  const selectedDesign = designProjects.find((p) => p.id === selectedDesignId) ?? null;
  const selectedVideo = videoProjects.find((v) => v.id === selectedVideoId) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFFFF] text-[#111111]">
        <Navbar wordmark={identity.wordmark} />

        <main>
          <HeroSection identity={identity} onUpdateIdentity={handleUpdateIdentity} />

          <DesignWorkSection
            projects={designProjects}
            onSelectProject={(project) => setSelectedDesignId(project.id)}
            onAddProject={handleAddDesignSlot}
          />

          <VideoWorkSection
            videos={videoProjects}
            onSelectVideo={(video) => setSelectedVideoId(video.id)}
            onAddVideo={handleAddVideoSlot}
          />

          <ContactSection socialLinks={INITIAL_SOCIAL_LINKS} />
        </main>

        <Footer name={identity.name} socialLinks={INITIAL_SOCIAL_LINKS} />

        <DesignLightboxModal
          project={selectedDesign}
          canDelete={designProjects.length > 1}
          onClose={() => setSelectedDesignId(null)}
          onUpdateProject={handleUpdateDesign}
          onDeleteProject={handleDeleteDesign}
        />

        <VideoPlayerModal
          video={selectedVideo}
          canDelete={videoProjects.length > 1}
          onClose={() => setSelectedVideoId(null)}
          onUpdateVideo={handleUpdateVideo}
          onDeleteVideo={handleDeleteVideo}
        />
      </div>
    </MotionConfig>
  );
}
