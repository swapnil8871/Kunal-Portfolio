import React, { useEffect, useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Loader from './components/Loader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Showreel from './components/Showreel';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import VideoModal from './components/VideoModal';
import { initialPortfolioProjects, STUDIO_INFO } from './data/portfolioData';

export default function App() {
  const [loaderDone, setLoaderDone] = useState(false);
  const [projects, setProjects] = useState(initialPortfolioProjects);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  // Sync with Express API when backend is running; fall back smoothly to portfolioData.js
  useEffect(() => {
    let cancelled = false;
    fetch('/api/portfolio')
      .then((res) => {
        if (!res.ok) throw new Error('API unavailable');
        return res.json();
      })
      .then((data) => {
        if (!cancelled && Array.isArray(data?.items) && data.items.length > 0) {
          setProjects(data.items);
        }
      })
      .catch(() => {
        // Keep curated static portfolioData.js entries
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setLoaderDone(true);
  }, []);

  const handleAddProject = useCallback(
    async (newItem) => {
      try {
        const res = await fetch('/api/portfolio', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newItem),
        });
        if (!res.ok) throw new Error('API error');
        const data = await res.json();
        setProjects((prev) => [data.item, ...prev]);
        return data.item;
      } catch {
        const localItem = {
          ...newItem,
          id: Date.now(),
          gallery: [newItem.thumbnail || '/images/showreel-poster.jpg'],
          isSample: !newItem.videoUrl,
        };
        setProjects((prev) => [localItem, ...prev]);
        throw new Error('Saved locally only');
      }
    },
    []
  );

  const handleOpenShowreel = useCallback(() => {
    setSelectedProject({
      id: 'studio-showreel',
      title: 'CineVibes Official Showreel',
      category: 'Showreel',
      client: 'Creative Cuts by CineVibes',
      year: '2026',
      duration: '02:18',
      camera: 'FX6 · Anamorphic Cinema',
      thumbnail: STUDIO_INFO.showreelPoster,
      gallery: STUDIO_INFO.showreelFrames,
      videoUrl: STUDIO_INFO.showreelVideoUrl,
      description:
        'A signature anthology uniting our finest wedding films, model shoots, marketing campaigns, documentary films, and corporate stories.',
      isSample: !STUDIO_INFO.showreelVideoUrl,
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-white overflow-x-clip">
        {/* Global subtle 35mm film grain overlay */}
        <div className="film-grain" aria-hidden="true" />

        {/* Subtle magnetic desktop cursor */}
        <CustomCursor />

        {/* Cinematic opening preloader */}
        <Loader onComplete={handleLoaderComplete} />

        {/* Floating glass pill navigation */}
        <Navbar />

        <main>
          <Hero
            ready={loaderDone}
            onSelectCategory={setActiveCategory}
            onOpenShowreel={handleOpenShowreel}
          />
          <About />
          <Services onSelectCategory={setActiveCategory} />
          <Portfolio
            projects={projects}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectProject={setSelectedProject}
            onAddProject={handleAddProject}
          />
          <Showreel onOpenFullscreen={handleOpenShowreel} />
          <WhyChooseUs />
          <Contact />
        </main>

        <Footer />
        <WhatsAppButton />

        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
