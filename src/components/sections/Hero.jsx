import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ArrowRight, Radio } from 'lucide-react';

const TITLE = "TECHTRONIX";
const TAGLINES = [
  "Where Innovation Meets Intelligence",
  "Redefine What's Possible",
  "The Future Runs Here",
];

function GlitchChar({ char, delay }) {
  return (
    <motion.span
      className="relative inline-block"
      initial={{ opacity: 0, y: 60, rotateX: -90 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{
        delay,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ display: 'inline-block', transformOrigin: 'bottom' }}
    >
      {char}
    </motion.span>
  );
}

function CountdownBox({ value, label, color }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center"
        style={{ background: 'rgba(0,229,200,0.04)', border: '1px solid rgba(0,229,200,0.15)', borderRadius: 8 }}
      >
        {/* Corner accents */}
        <span className="absolute top-0 left-0 w-2 h-2 border-t border-l" style={{ borderColor: color }} />
        <span className="absolute top-0 right-0 w-2 h-2 border-t border-r" style={{ borderColor: color }} />
        <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l" style={{ borderColor: color }} />
        <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r" style={{ borderColor: color }} />
        <span className="font-orbitron text-2xl md:text-3xl font-black text-white">
          {String(value).padStart(2, '0')}
        </span>
      </motion.div>
      <span className="text-[10px] md:text-xs font-outfit tracking-[0.2em] mt-2 uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [showSub, setShowSub] = useState(false);

  useEffect(() => {
    const targetDate = new Date('2026-04-21T09:00:00+05:30');
    const interval = setInterval(() => {
      const diff = targetDate - new Date();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    }, 1000);
    const taglineTimer = setInterval(() => {
      setTaglineIndex(i => (i + 1) % TAGLINES.length);
    }, 3500);
    const subTimer = setTimeout(() => setShowSub(true), 1800);
    return () => { clearInterval(interval); clearInterval(taglineTimer); clearTimeout(subTimer); };
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Animated ring glow behind title */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        {[500, 700, 900].map((size, i) => (
          <motion.div
            key={size}
            animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
            transition={{ duration: 20 + i * 8, repeat: Infinity, ease: 'linear' }}
            className="absolute rounded-full border"
            style={{
              width: size, height: size,
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              borderColor: i === 0 ? 'rgba(0,229,200,0.08)' : i === 1 ? 'rgba(124,92,252,0.06)' : 'rgba(255,58,92,0.04)',
              borderStyle: i === 1 ? 'dashed' : 'solid',
            }}
          />
        ))}
      </motion.div>

      {/* Sweeping scanline */}
      <motion.div
        initial={{ top: '-10%' }}
        animate={{ top: '110%' }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 5 }}
        className="absolute left-0 w-full h-[2px] pointer-events-none z-10"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,200,0.4), transparent)' }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-6xl mx-auto w-full">

        {/* Live badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6, type: 'spring' }}
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-outfit tracking-widest uppercase"
          style={{ background: 'rgba(0,229,200,0.08)', border: '1px solid rgba(0,229,200,0.25)', color: '#00E5C8' }}
        >
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          >
            <Radio className="w-3 h-3" />
          </motion.span>
          April 21 – 22, 2026 &nbsp;·&nbsp; Basaveshwar Engineering College Bagalkote
        </motion.div>

        {/* Main Title — letter-by-letter 3D flip */}
        <div className="mb-4 overflow-hidden" style={{ perspective: '800px' }}>
          <h1 className="font-orbitron font-black tracking-tighter leading-none"
            style={{ fontSize: 'clamp(2.8rem, 10vw, 8rem)' }}>
            {TITLE.split('').map((ch, i) => (
              <GlitchChar key={i} char={ch} delay={0.4 + i * 0.06} />
            ))}
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="font-orbitron font-black tracking-widest"
            style={{ fontSize: 'clamp(1.5rem, 5vw, 3.5rem)', color: '#00E5C8', textShadow: '0 0 20px rgba(0,229,200,0.6), 0 0 60px rgba(0,229,200,0.2)' }}
          >
            2.0
          </motion.div>
        </div>

        {/* Rotating tagline */}
        <div className="h-8 mb-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={taglineIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="font-outfit text-base md:text-xl"
              style={{ color: 'rgba(255,255,255,0.55)', letterSpacing: '0.05em' }}
            >
              {TAGLINES[taglineIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Countdown */}
        <AnimatePresence>
          {showSub && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex gap-5 md:gap-8 mb-12"
            >
              <CountdownBox value={timeLeft.days} label="Days" color="#00E5C8" />
              <CountdownBox value={timeLeft.hours} label="Hours" color="#7C5CFC" />
              <CountdownBox value={timeLeft.minutes} label="Mins" color="#00E5C8" />
              <CountdownBox value={timeLeft.seconds} label="Secs" color="#FF3A5C" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTAs */}
        <AnimatePresence>
          {showSub && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="https://forms.gle/XzcF4f43EeE4oTyu5"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group relative px-8 py-4 font-orbitron font-bold uppercase tracking-wider text-sm overflow-hidden text-black flex items-center gap-2 justify-center"
                style={{ background: 'linear-gradient(135deg, #00E5C8, #7C5CFC)' }}
              >
                <motion.span
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(135deg, #7C5CFC, #00E5C8)', opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Register Now
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.a>

              <motion.a
                href="https://techtronix-2-0.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="group px-8 py-4 font-orbitron font-bold uppercase tracking-wider text-sm flex items-center gap-2 justify-center"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(124,92,252,0.4)',
                  color: 'rgba(255,255,255,0.8)',
                  transition: 'border-color 0.3s, color 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#7C5CFC'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(124,92,252,0.4)'; e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
              >
                View Rule Book
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Organised by */}
        {showSub && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mt-12 font-outfit text-xs uppercase tracking-[0.3em]"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            Dept. of AI & ML &nbsp;·&nbsp; AIM (Association Of Intelligent Minds)
          </motion.p>
        )}
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-outfit uppercase tracking-[0.25em]" style={{ color: 'rgba(255,255,255,0.2)' }}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-[1px] h-8"
          style={{ background: 'linear-gradient(to bottom, rgba(0,229,200,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
