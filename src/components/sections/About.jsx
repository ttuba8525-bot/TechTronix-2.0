import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Database, ShieldAlert, Code, Lightbulb } from 'lucide-react';

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const cards = [
    {
      icon: <Database className="w-8 h-8 text-neonBlue" />,
      title: "Data Analysis",
      description: "Dive deep into data logic in DataRush, our flagship data analysis challenge.",
      offset: "md:mt-0"
    },
    {
      icon: <ShieldAlert className="w-8 h-8 text-neonPink" />,
      title: "Cyber Security",
      description: "Test your wits and hacking skills to break out of BreachHunt, our cyber escape challenge.",
      offset: "md:mt-16"
    },
    {
      icon: <Code className="w-8 h-8 text-neonPurple" />,
      title: "Coding & Design",
      description: "Show off your UI/UX skills in PromptKraft and crack complex logic in Output Arena.",
      offset: "md:mt-0"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-neonBlue" />,
      title: "Strategy & Pitching",
      description: "Bid smartly in AlgoBid and pitch your groundbreaking startup ideas on The Founder's Stage.",
      offset: "md:mt-16"
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-32 relative z-10 overflow-hidden bg-black/50 border-t border-white/5">
      {/* Animated Circuit Background */}
      <motion.div style={{ opacity }} className="absolute inset-0 pointer-events-none">
        <svg className="absolute left-0 top-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path 
            d="M0,20 L30,20 L40,40 L100,40" 
            fill="none" 
            stroke="#00E5C8" 
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path 
            d="M100,80 L70,80 L60,60 L0,60" 
            fill="none" 
            stroke="#7C5CFC" 
            strokeWidth="0.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
          />
          <circle cx="30" cy="20" r="0.8" fill="#00E5C8" />
          <circle cx="70" cy="80" r="0.8" fill="#7C5CFC" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex-1 lg:max-w-lg"
          >
            <div className="inline-flex items-center gap-3 mb-6 px-4 py-2 border border-white/10 bg-white/5 rounded-full font-orbitron text-xs tracking-widest text-neonBlue">
              <span className="w-2 h-2 rounded-full bg-neonBlue animate-pulse" />
              SYSTEM OVERVIEW
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-orbitron font-black text-white mb-8 leading-tight">
              DECODE THE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">FUTURE.</span>
            </h2>
            
            <div className="space-y-6 font-outfit text-gray-300 text-lg leading-relaxed mb-10 border-l-2 border-neonBlue pl-6">
              <p>
                TechTronix 2.0 is the premier technical festival hosted by the Department of Artificial Intelligence & Machine Learning at Basaveshwara Engineering College Bagalkote.
              </p>
              <p>
                Organized by the AIML department's association, AIM (Association Of Intelligent Minds), this college-level 2-day extravaganza is designed to push your limits. Engage in data analysis challenges, cyber escape rooms, web design competitions, code prediction battles, strategic auctions, and pitch your startup ideas!
              </p>
            </div>
            
            <div className="grid grid-cols-3 gap-4 border-y border-white/10 py-6">
              <div className="text-center p-2">
                <span className="block font-orbitron text-3xl text-neonBlue font-bold mb-1">2</span>
                <span className="text-xs font-outfit text-gray-500 uppercase tracking-wider">Days</span>
              </div>
              <div className="text-center p-2 border-x border-white/10">
                <span className="block font-orbitron text-3xl text-neonPurple font-bold mb-1">6</span>
                <span className="text-xs font-outfit text-gray-500 uppercase tracking-wider">Events</span>
              </div>
              <div className="text-center p-2">
                <span className="block font-orbitron text-3xl text-neonPink font-bold mb-1">100+</span>
                <span className="text-xs font-outfit text-gray-500 uppercase tracking-wider">Minds</span>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid - Asymmetrical */}
          <div className="flex-1 relative w-full h-[600px] md:h-[500px]">
             {/* Center decorative orb */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neonBlue/10 blur-[50px] rounded-full z-0" />
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10 h-full">
               <motion.div style={{ y: y1 }} className="flex flex-col gap-6">
                 {cards.slice(0, 2).map((card, index) => (
                   <AboutCard key={index} card={card} index={index} />
                 ))}
               </motion.div>
               <motion.div style={{ y: y2 }} className="flex flex-col gap-6 pt-0 md:pt-16">
                 {cards.slice(2, 4).map((card, index) => (
                   <AboutCard key={index + 2} card={card} index={index + 2} />
                 ))}
               </motion.div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function AboutCard({ card, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group p-8 bg-[#081428]/80 backdrop-blur-md border border-white/10 hover:border-neonBlue/50 transition-all hover:bg-white/5 relative overflow-hidden"
      style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)' }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neonBlue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Top right corner accent */}
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-white/20 group-hover:border-neonBlue transition-colors" />

      <div className="relative w-12 h-12 flex items-center justify-center mb-6">
         <div className="absolute inset-0 bg-white/5 rounded-lg rotate-45 group-hover:rotate-90 transition-transform duration-500 border border-white/10" />
         <div className="relative z-10 group-hover:scale-110 transition-transform duration-300">
           {card.icon}
         </div>
      </div>
      
      <h3 className="font-orbitron font-bold text-xl text-white mb-3 group-hover:text-neonBlue transition-colors">{card.title}</h3>
      <p className="font-outfit text-gray-400 text-sm leading-relaxed">
        {card.description}
      </p>
    </motion.div>
  );
}
