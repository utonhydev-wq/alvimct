import { FaqSection } from './components/FaqSection';
import { FacilitySection } from './components/FacilitySection';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ModalitiesSection } from './components/ModalitiesSection';
import { PlansSection } from './components/PlansSection';
import { ScheduleSection } from './components/ScheduleSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { UnitsSection } from './components/UnitsSection';
import { useLiveStatus } from './hooks/useLiveStatus';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const liveStatus = useLiveStatus();

  return (
    <div className="min-h-[100dvh] bg-[#FAF8F5] text-[#1A1715] dark:bg-[#12100E] dark:text-[#F5F2EE]">
      <ScrollProgressBar />
      <Header isDark={isDark} onToggleTheme={toggleTheme} liveStatus={liveStatus} />

      <main>
        <HeroSection />
        <ModalitiesSection />
        <ScheduleSection />
        <PlansSection />
        <FacilitySection />
        <UnitsSection />
        <FaqSection />
      </main>

      <Footer />
      <FloatingWidgets liveStatus={liveStatus} />
    </div>
  );
}
