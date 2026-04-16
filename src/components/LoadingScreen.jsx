import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

const BOOT_SEQUENCE = [
  { text: "INITIALIZING SYSTEM CORE...", delay: 0 },
  { text: "LOADING NEURAL PATHWAYS [████████--] 80%", delay: 400 },
  { text: "ESTABLISHING UPLINK TO TECHTRONIX MAINFRAME", delay: 800 },
  { text: "DECRYPTING SECURITY PROTOCOLS...", delay: 1200 },
  { text: "BYPASSING FIREWALL...", delay: 1500 },
  { text: "ACCESS GRANTED. WELCOME ADMIN.", delay: 2000 }
];

export default function LoadingScreen({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Sequence the text lines
    BOOT_SEQUENCE.forEach(({ text, delay }) => {
      setTimeout(() => {
        setLines(prev => [...prev, text]);
      }, delay);
    });

    // Animate progress bar
    const progressInterval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 800); // Wait a bit after 100%
          return 100;
        }
        return p + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        exit={{ opacity: 0, y: -20, scale: 1.05 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030B14] overflow-hidden"
      >
        {/* Background grid */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#00E5C8 1px, transparent 1px), linear-gradient(90deg, #00E5C8 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Scanline */}
        <motion.div
          animate={{ top: ['-10%', '110%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00E5C8]/40 to-transparent z-10 pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-sm rounded-xl overflow-hidden box-shadow-neon-blue">
          {/* Main Title Glitch effect */}
          <div className="flex flex-col items-center justify-center mb-10 h-32 relative">
             <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-center gap-4"
             >
               <Terminal className="w-12 h-12 text-[#00E5C8]" />
               <h1 className="font-orbitron font-black text-5xl md:text-6xl text-white tracking-widest relative">
                 <span className="relative z-10">TECH<span className="text-[#00E5C8]" style={{ textShadow: '0 0 20px rgba(0,229,200,0.6)' }}>TRONIX</span></span>
                 {/* Glitch layers */}
                 <motion.span 
                    animate={{ x: [-2, 2, -1, 0, 1] }} 
                    transition={{ repeat: Infinity, duration: 0.2, repeatType: "mirror" }} 
                    className="absolute top-0 left-0 text-[#FF3A5C] mix-blend-screen opacity-50 z-0 select-none clip-path-glitch-1"
                 >TECHTRONIX</motion.span>
                 <motion.span 
                    animate={{ x: [2, -2, 1, 0, -1] }} 
                    transition={{ repeat: Infinity, duration: 0.3, repeatType: "mirror" }} 
                    className="absolute top-0 left-0 text-[#7C5CFC] mix-blend-screen opacity-50 z-0 select-none clip-path-glitch-2"
                 >TECHTRONIX</motion.span>
               </h1>
             </motion.div>
             <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-[#00E5C8]/60 font-outfit text-sm mt-2 tracking-[0.3em] uppercase"
             >
               SYSTEM DIAGNOSTIC v2.0
             </motion.p>
          </div>

          {/* Terminal output */}
          <div className="h-48 overflow-hidden font-mono text-sm md:text-base text-gray-300">
            {lines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-2"
              >
                <span className="text-[#00E5C8] mr-2">&gt;</span>
                {line}
              </motion.div>
            ))}
            {/* Blinking cursor */}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="inline-block w-2 h-4 bg-[#00E5C8] ml-2 align-middle"
            />
          </div>

          {/* Progress bar */}
          <div className="mt-8">
            <div className="flex justify-between font-outfit text-xs text-gray-400 mb-2 tracking-widest">
              <span>SYSTEM BOOT</span>
              <span>{Math.min(100, progress)}%</span>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00E5C8] to-[#7C5CFC]"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, progress)}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
