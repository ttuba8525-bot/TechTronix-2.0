import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    title: "Opening Ceremony 2024",
    desc: "Students and faculty gather for the grand inauguration.",
    gradient: "from-neonBlue/40 to-neonPurple/40"
  },
  {
    title: "Coding Challenge Finals",
    desc: "Intense battles at the terminal as competitors race to the finish.",
    gradient: "from-neonPurple/40 to-neonPink/40"
  },
  {
    title: "AI Workshop Sessions",
    desc: "Hands-on learning with real-world ML models and datasets.",
    gradient: "from-neonPink/40 to-orange-500/40"
  },
  {
    title: "Tech Talks & Keynotes",
    desc: "Industry leaders sharing insights on the future of technology.",
    gradient: "from-green-500/40 to-neonBlue/40"
  },
  {
    title: "Award Ceremony",
    desc: "Celebrating the brilliant minds who rose to the top.",
    gradient: "from-yellow-400/40 to-neonPurple/40"
  }
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1);
      setCurrent(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const go = (dir) => {
    setDirection(dir);
    setCurrent(prev => (prev + dir + slides.length) % slides.length);
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir < 0 ? '100%' : '-100%', opacity: 0 })
  };

  return (
    <section id="gallery" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            EVENT <span className="text-neonPurple" style={{ textShadow: '0 0 10px #7C5CFC, 0 0 20px #7C5CFC' }}>GALLERY</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit">Relive the highlights from TechTronix 1.0</p>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 aspect-video max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={current}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className={`absolute inset-0 bg-gradient-to-br ${slides[current].gradient} flex flex-col items-center justify-center p-12`}
            >
              {/* Placeholder visual */}
              <div className="absolute inset-0 bg-darkBG/50 backdrop-blur-sm" />
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(#00E5C8 1px, transparent 1px), linear-gradient(90deg, #00E5C8 1px, transparent 1px)`,
                  backgroundSize: '40px 40px'
                }}
              />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 rounded-full border-2 border-white/30 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586A2 2 0 0113 11h1.586a2 2 0 011.414.586L20 16m-6-8a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-orbitron text-2xl font-bold text-white mb-3">{slides[current].title}</h3>
                <p className="font-outfit text-gray-300 max-w-md">{slides[current].desc}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <button
            onClick={() => go(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-neonBlue hover:text-neonBlue transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => go(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/50 border border-white/20 rounded-full flex items-center justify-center text-white hover:border-neonBlue hover:text-neonBlue transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-neonBlue w-6 shadow-neon-blue' : 'bg-white/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
