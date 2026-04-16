import { useState, useEffect } from 'react';
import { Menu, X, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Events', href: '#events' },
    { name: 'Schedule', href: '#schedule' },
    { name: 'Venue', href: '#venue' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/40 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Terminal className="text-neonBlue w-8 h-8" />
            <span className="font-orbitron font-bold text-xl tracking-wider text-white">
              TECH<span className="text-neonBlue text-glow-blue">TRONIX</span> 2.0
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-white/80 hover:text-neonBlue transition-colors font-outfit text-sm uppercase tracking-widest hover:text-glow-blue"
              >
                {link.name}
              </a>
            ))}
            <motion.a 
              href="https://forms.gle/XzcF4f43EeE4oTyu5"
              target="_blank"
              rel="noopener noreferrer"  
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-6 py-2 uppercase tracking-wider text-sm font-orbitron overflow-hidden"
            >
              {/* Animated background on hover */}
              <div className="absolute inset-0 bg-neonBlue translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <div className="absolute inset-0 border border-neonBlue" />
              <span className="relative z-10 text-neonBlue group-hover:text-black transition-colors duration-300">
                Register
              </span>
            </motion.a>
          </div>


          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-darkBG/95 backdrop-blur-lg border-b border-white/10 md:hidden"
          >
            <div className="flex flex-col py-4 px-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-neonBlue font-outfit text-lg uppercase tracking-widest"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="https://forms.gle/XzcF4f43EeE4oTyu5"
                target="_blank"
                rel="noopener noreferrer" 
                onClick={() => setIsOpen(false)}
                className="text-center px-6 py-3 border border-neonBlue text-neonBlue font-orbitron uppercase tracking-wider hover:bg-neonBlue hover:text-black transition-all relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-neonBlue translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative z-10">Register Now</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
