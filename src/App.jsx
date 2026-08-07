import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import CustomCursor from './components/CustomCursor';
import ParticlesBg from './components/ParticlesBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import CodingProfiles from './components/CodingProfiles';
import CurrentlyLearning from './components/CurrentlyLearning';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TerminalWidget from './components/TerminalWidget';
import AIChatbot from './components/AIChatbot';
import ResumeModal from './components/ResumeModal';
import LoadingScreen from './components/LoadingScreen';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [botOpen, setBotOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <ThemeProvider>
      {loading ? (
        <LoadingScreen onFinish={() => setLoading(false)} />
      ) : (
        <div className="relative min-h-screen custom-cursor-active selection:bg-amber-600 selection:text-white">
          <CustomCursor />
          <ParticlesBg />
          
          <Navbar
            onOpenTerminal={() => setTerminalOpen(true)}
            onOpenBot={() => setBotOpen(true)}
          />

          <main className="relative z-10">
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certifications />
            <CodingProfiles />
            <CurrentlyLearning />
            <Achievements />
            <Contact />
          </main>

          <Footer />

          {/* Interactive Modals & Widgets */}
          <TerminalWidget
            isOpen={terminalOpen}
            onClose={() => setTerminalOpen(false)}
          />

          <AIChatbot
            isOpen={botOpen}
            onClose={() => setBotOpen(false)}
          />

          <ResumeModal
            isOpen={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
        </div>
      )}
    </ThemeProvider>
  );
}
