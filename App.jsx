import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AdvantageBento from './components/AdvantageBento';
import ProgramExplorer from './components/ProgramExplorer';
import SpeedChallenge from './components/SpeedChallenge';
import CampusTour from './components/CampusTour';
import TransformationTimeline from './components/TransformationTimeline';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import ContactAndFooter from './components/ContactAndFooter';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { PROGRAMS } from './data/academyData';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState(PROGRAMS[0].title);

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProgram = (programTitle) => {
    setSelectedProgram(programTitle);
    scrollToSection('#contact');
  };

  const handleBookSpeedDemo = () => {
    const vedicProgram = PROGRAMS.find((p) => p.id === 'vedic-maths');
    if (vedicProgram) {
      setSelectedProgram(vedicProgram.title);
    }
    scrollToSection('#contact');
  };

  return (
    <div className="min-h-screen bg-[#060913] text-[#F8FAFC] overflow-x-clip">
      <Navbar onBookDemo={() => scrollToSection('#contact')} />

      <main>
        <HeroSection
          onBookDemo={() => scrollToSection('#contact')}
          onScrollToChallenge={() => scrollToSection('#speed-challenge')}
        />
        <AdvantageBento />
        <ProgramExplorer onSelectProgram={handleSelectProgram} />
        <SpeedChallenge onBookSpeedDemo={handleBookSpeedDemo} />
        <CampusTour />
        <TransformationTimeline />
        <TestimonialsAndFaq />
        <ContactAndFooter
          selectedProgram={selectedProgram}
          onProgramChange={setSelectedProgram}
        />
      </main>

      <FloatingWhatsApp />
    </div>
  );
}
