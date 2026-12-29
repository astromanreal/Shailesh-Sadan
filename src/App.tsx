import { useState, useEffect, useCallback } from 'react';
import { NAV_ITEMS, type PageId } from './data/property';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import type { TimingSelection } from './components/CheckInSelector';
import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { PricingPage } from './pages/PricingPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { LocationPage } from './pages/LocationPage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES = new Set<PageId>(NAV_ITEMS.map((item) => item.id));

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').trim() as PageId;
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => readPageFromHash());
  const [selectedRoomId, setSelectedRoomId] = useState<string>('standard-double');
  const [timing, setTiming] = useState<TimingSelection>({
    presetId: 'standard',
    checkIn: '12:00 PM',
    checkOut: '11:00 AM',
  });

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectAccommodation = useCallback(
    (roomId: string) => {
      setSelectedRoomId(roomId);
      navigate('contact');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#141A18]">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main key={currentPage} className="flex-1 animate-page-enter">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSelectAccommodation={handleSelectAccommodation}
          />
        )}
        {currentPage === 'rooms' && (
          <RoomsPage
            onSelectAccommodation={handleSelectAccommodation}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'pricing' && <PricingPage onNavigate={navigate} />}
        {currentPage === 'amenities' && <AmenitiesPage onNavigate={navigate} />}
        {currentPage === 'location' && <LocationPage onNavigate={navigate} />}
        {currentPage === 'policies' && (
          <PoliciesPage
            timing={timing}
            onTimingChange={setTiming}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            selectedRoomId={selectedRoomId}
            onSelectRoomId={setSelectedRoomId}
            timing={timing}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <MobileActionBar />
    </div>
  );
}
