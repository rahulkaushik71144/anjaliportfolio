import { useEffect, useMemo, useState } from 'react';
import { About } from '../components/About';
import { Capabilities } from '../components/Capabilities';
import { Contact } from '../components/Contact';
import { Experiments } from '../components/Experiments';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { LocalTime } from '../components/LocalTime';
import { Navbar } from '../components/Navbar';
import { ProjectDetail } from '../components/ProjectDetail';
import { ProjectGrid } from '../components/ProjectGrid';
import { SELECTED_WORK } from '../data/projects';
import { FORMAT_STUDIES } from '../data/studies';
import type { PortfolioItem, WorkCategory } from '../types/portfolio';

export function Home() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory | 'All'>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [activeSection, setActiveSection] = useState<string>('index');

  const filteredWork = useMemo(() => {
    if (activeCategory === 'All') return SELECTED_WORK;
    return SELECTED_WORK.filter((project) =>
      project.categories.includes(activeCategory),
    );
  }, [activeCategory]);

  // Determine active navigation collection for Prev/Next stepping inside monograph viewer
  const modalCollection = useMemo(() => {
    if (!selectedItem) return [];
    return selectedItem.collection === 'work'
      ? (filteredWork.length > 0 ? filteredWork : SELECTED_WORK)
      : FORMAT_STUDIES;
  }, [selectedItem, filteredWork]);

  // Track visible editorial section for understated active nav feedback
  useEffect(() => {
    const sectionIds = ['index', 'work', 'studies', 'about', 'capabilities', 'contact'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 220;
      let current = 'index';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id === 'capabilities' ? 'about' : id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'index') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilterFromCapabilities = (category: WorkCategory) => {
    setActiveCategory(category);
    scrollToSection('work');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <Hero
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          totalMatchingCount={filteredWork.length}
        />

        <LocalTime />

        <ProjectGrid
          items={filteredWork}
          activeCategory={activeCategory}
          onSelectProject={setSelectedItem}
          onResetFilter={() => setActiveCategory('All')}
        />

        <Experiments
          studies={FORMAT_STUDIES}
          onSelectStudy={setSelectedItem}
        />

        <About />

        <Capabilities onFilterByCapability={handleFilterFromCapabilities} />

        <Contact />
      </main>

      <Footer onBackToTop={() => scrollToSection('index')} />

      {selectedItem && (
        <ProjectDetail
          item={selectedItem}
          collectionItems={modalCollection}
          onClose={() => setSelectedItem(null)}
          onNavigate={setSelectedItem}
        />
      )}
    </div>
  );
}
