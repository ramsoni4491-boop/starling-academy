import { useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AdvantageBento from './AdvantageBento';
import ProgramExplorer from './ProgramExplorer';
import SpeedChallenge from './SpeedChallenge';
import CampusTour from './CampusTour';
import TransformationTimeline from './TransformationTimeline';
import TestimonialsAndFaq from './TestimonialsAndFaq';
import ContactAndFooter from './ContactAndFooter';
import FloatingWhatsApp from './FloatingWhatsApp';
import { PROGRAMS } from './academyData';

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

