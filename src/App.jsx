import { useState, useCallback } from 'react';
import Background from './components/Background';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Events from './components/sections/Events';
import Highlights from './components/sections/Highlights';
import Organizers from './components/sections/Organizers';
import Venue from './components/sections/Venue';
import Contact from './components/sections/Contact';
import './index.css';

export default function App() {
  const [loading, setLoading] = useState(true);
  const handleLoadComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      {!loading && (
        <>
          <Background />
          <div className="relative z-10 custom-scrollbar overflow-y-auto">
            <Navbar />
            <main>
              <Hero />
              <About />
              <Events />
              <Highlights />
              <Organizers />
              <Venue />
              <Contact />
            </main>
            <Footer />
          </div>
        </>
      )}
    </>
  );
}
