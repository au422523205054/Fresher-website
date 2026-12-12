import { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { CinematicIntro } from './components/CinematicIntro';
import { BackgroundAtmosphere, SectionDivider } from './components/BackgroundAtmosphere';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { EventsSection } from './components/EventsSection';
import { MediaPartnersSection } from './components/MediaPartnersSection';
import { RegistrationSection } from './components/RegistrationSection';
import { InvitationTrigger } from './components/InvitationTrigger';
import { FullScreenInvitation } from './components/FullScreenInvitation';
import { Footer } from './components/Footer';
import { MAX_EVENTS_ALLOWED, type EventId } from './config/registrationConfig';

const INTRO_SESSION_KEY = 'as_freshers_2026_intro_seen';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
    } catch {
      return true;
    }
  });
  const [selectedEvents, setSelectedEvents] = useState<EventId[]>([]);
  const [invitationOpen, setInvitationOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  }, []);

  const handleToggleEvent = useCallback((eventId: EventId) => {
    setSelectedEvents((prev) => {
      if (prev.includes(eventId)) {
        return prev.filter((item) => item !== eventId);
      }
      if (prev.length >= MAX_EVENTS_ALLOWED) {
        return prev;
      }
      return [...prev, eventId];
    });
  }, []);

  const handleClearEvents = useCallback(() => {
    setSelectedEvents([]);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-gala-canvas relative min-h-screen overflow-x-clip text-slate-100">
        <BackgroundAtmosphere />

        <CinematicIntro visible={showIntro} onComplete={handleIntroComplete} />

        <Navbar selectedEvents={selectedEvents} onReplayIntro={handleReplayIntro} />

        <main className="relative z-10">
          <HeroSection />
          <SectionDivider accent="gold" />
          <AboutSection />
          <SectionDivider accent="cyan" />
          <EventsSection selectedEvents={selectedEvents} onToggleEvent={handleToggleEvent} />
          <SectionDivider accent="gold" />
          <MediaPartnersSection />
          <SectionDivider accent="cyan" />
          <RegistrationSection
            selectedEvents={selectedEvents}
            onToggleEvent={handleToggleEvent}
            onClearEvents={handleClearEvents}
          />
          <InvitationTrigger onOpenInvitation={() => setInvitationOpen(true)} />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />

        <FullScreenInvitation
          open={invitationOpen}
          onClose={() => setInvitationOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
