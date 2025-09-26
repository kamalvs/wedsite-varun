import { useState } from 'react';
import {
  LandingSection,
  ProgramDetailsSection,
  CoupleDetailsSection,
  WishesSection,
  // LocationSection,
  Footer,
  MapButton,
} from './components';
import ScrollBasedCarousel from './components/ui/ScrollBasedCarousel';
import MusicPlayer from './components/ui/MusicPlayer';
import { wishes } from './data/weddingData';

function App() {
  const [isMapOpen, setIsMapOpen] = useState(false);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#E8E2DB' }}>
      <LandingSection />
      <CoupleDetailsSection />
      <ProgramDetailsSection />
      <WishesSection />
      {/* <LocationSection /> */}
      <Footer />
      <MapButton
        isOpen={isMapOpen}
        onToggle={() => setIsMapOpen(!isMapOpen)}
        onClose={() => setIsMapOpen(false)}
      />
      <ScrollBasedCarousel wishes={wishes} />
      <MusicPlayer />
    </div>
  );
}

export default App;
