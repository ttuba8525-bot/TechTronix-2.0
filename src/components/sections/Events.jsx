import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Database, Shield, Wand2, Terminal, Gavel, Mic2, X, ChevronRight } from 'lucide-react';

const events = [
  {
    id: 1,
    title: "DataRush",
    tagline: "Analyze. Answer. Ace It.",
    icon: <Database className="w-7 h-7" />,
    color: "from-neonBlue to-cyan-600",
    glowColor: "#00E5C8",
    accent: "neonBlue",
    shortDesc: "A high-intensity MongoDB data challenge. Analyze structured JSON datasets and answer questions with precision — one shot per question.",
    fullDesc: `In this high-intensity data challenge, participants will be provided with a structured MongoDB dataset (JSON format) containing multiple records. Teams must carefully analyze the data and answer a series of questions based on it.

Each team gets only one chance to respond to each question. Participants must approach the volunteer and deliver their answer in a single attempt — accuracy, attention to detail, and speed are crucial. Any incorrect answer or spelling mistake may lead to deduction in points, making precision just as important as understanding.`,
  },
  {
    id: 2,
    title: "BreachHunt",
    tagline: "Navigate. Decode. Survive.",
    icon: <Shield className="w-7 h-7" />,
    color: "from-neonPink to-red-700",
    glowColor: "#FF3A5C",
    accent: "neonPink",
    shortDesc: "A simulated cyber attack is live. Navigate 10 interactive levels using image, video & hidden hint clues to secure the system before time runs out.",
    fullDesc: `A simulated cyber attack has been launched, and your system is at risk. In this immersive, web-based challenge, participants must navigate through a series of 10 interactive levels, each presenting clues in the form of images, videos, and hidden hints.

Teams must carefully analyze the given content, decode the information, and submit the correct answer to progress further. Each correct answer unlocks the next stage — but time is limited, and every second counts.`,
  },
  {
    id: 3,
    title: "PromptKraft",
    tagline: "Prompt. Design. Build.",
    icon: <Wand2 className="w-7 h-7" />,
    color: "from-neonPurple to-violet-800",
    glowColor: "#7C5CFC",
    accent: "neonPurple",
    shortDesc: "A creative web challenge. Receive a prompt with theme, design elements & visual guidelines — then build a stunning, functional website within the time limit.",
    fullDesc: `In this hands-on creative challenge, participants will be provided with an initial prompt that includes a theme, design elements, and visual guidelines. Using this prompt as a foundation, teams must expand, interpret, and build a functional webpage or website within a limited time.

Participants are free to use their creativity, technical skills, and design sense to transform the given prompt into a complete and visually appealing web solution.`,
  },
  {
    id: 4,
    title: "Output Arena",
    tagline: "Predict. Reason. Dominate.",
    icon: <Terminal className="w-7 h-7" />,
    color: "from-green-400 to-emerald-700",
    glowColor: "#4ade80",
    accent: "green-400",
    shortDesc: "Predict the exact output of complex code snippets without running them. Mental simulation, logic and zero margin for error.",
    fullDesc: `In this logic-driven challenge, participants will be presented with a series of code snippets and must carefully analyze them to predict the exact output — without executing the code. Each question tests the participant's understanding of programming concepts, attention to detail, and ability to mentally simulate code execution.

Participants must rely purely on their logic and reasoning — there are no second chances, and precision is key.`,
  },
  {
    id: 5,
    title: "AlgoBid",
    tagline: "Bid Smart. Solve Hard. Win Big.",
    icon: <Gavel className="w-7 h-7" />,
    color: "from-orange-400 to-red-700",
    glowColor: "#fb923c",
    accent: "orange-400",
    shortDesc: "A strategic auction-style coding battle. Bid your points wisely on easy, medium, and hard problems — higher risk means higher rewards.",
    fullDesc: `In this strategic and problem-solving challenge, all teams will begin with a common easy-level question to ensure a fair starting point.

Following this, teams will enter an auction phase, where they are given a fixed number of points to bid on additional challenges:
• One medium-level problem
• One hard-level problem

Each problem comes at a cost, and teams must carefully decide how to allocate their points. Choosing higher-value problems may offer greater rewards, but also involves higher risk. Once the auction concludes, teams must solve all three problems — easy, medium, and hard — within the given time.`,
  },
  {
    id: 6,
    title: "The Founder's Stage",
    tagline: "Ideate. Pitch. Inspire.",
    icon: <Mic2 className="w-7 h-7" />,
    color: "from-yellow-400 to-orange-600",
    glowColor: "#facc15",
    accent: "yellow-400",
    shortDesc: "Present your innovative product or idea to a panel of judges. Develop it, prep a PPT, deliver a compelling pitch — and make your mark.",
    fullDesc: `In this final round, teams will present their innovative ideas or products in front of a panel of judges. Participants will be given a limited time to:
• Develop or refine their idea
• Prepare a structured presentation (PPT)
• Deliver a compelling pitch

Teams may present an existing idea or come up with a new concept during the preparation time. The focus is on clearly communicating the problem, solution, uniqueness, and potential impact of their product.`,
  }
];

export default function Events() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section id="events" className="py-24 relative z-10 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">

        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            THE <span className="text-neonBlue" style={{ textShadow: '0 0 10px #00E5C8, 0 0 20px #00E5C8' }}>EVENTS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 font-outfit max-w-2xl mx-auto"
          >
            Six battlegrounds. Infinite possibilities. Choose your challenge and prove your worth.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden cursor-pointer transition-all duration-500"
              style={{ '--glow': event.glowColor }}
              onClick={() => setSelectedEvent(event)}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-15 transition-opacity duration-500 bg-gradient-to-br ${event.color}`} />

              {/* Top accent bar */}
              <div className={`absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r ${event.color} group-hover:w-full transition-all duration-500`} />

              <div className="relative z-10 p-7 flex flex-col h-full min-h-[280px]">
                {/* Icon + Number */}
                <div className="flex items-start justify-between mb-6">
                  <div
                    className="w-14 h-14 rounded-xl border border-white/10 flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 bg-black/40"
                    style={{ boxShadow: `0 0 0 0 ${event.glowColor}` }}
                  >
                    {event.icon}
                  </div>
                  <span className="font-orbitron text-4xl font-black text-white/5 group-hover:text-white/10 transition-colors select-none">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="font-orbitron text-xl font-bold text-white mb-1">{event.title}</h3>
                <p className={`text-xs font-orbitron uppercase tracking-widest mb-4`}
                   style={{ color: event.glowColor }}>
                  {event.tagline}
                </p>

                <p className="text-gray-400 font-outfit text-sm leading-relaxed flex-grow">
                  {event.shortDesc}
                </p>

                {/* CTA */}
                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-sm font-orbitron tracking-wider text-gray-500 group-hover:text-white transition-colors">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-2xl w-full bg-darkBG border border-white/10 rounded-2xl overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              {/* Top gradient border */}
              <div className={`h-1 w-full bg-gradient-to-r ${selectedEvent.color}`} />

              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center text-white">
                        {selectedEvent.icon}
                      </div>
                      <div>
                        <h3 className="font-orbitron text-2xl font-bold text-white">{selectedEvent.title}</h3>
                        <p className="text-xs font-orbitron uppercase tracking-widest mt-0.5" style={{ color: selectedEvent.glowColor }}>
                          {selectedEvent.tagline}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedEvent(null)}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Description */}
                <div className="font-outfit text-gray-300 text-sm leading-relaxed whitespace-pre-line max-h-72 overflow-y-auto pr-2 custom-scrollbar">
                  {selectedEvent.fullDesc}
                </div>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-gray-500 font-outfit text-xs uppercase tracking-widest">TechTronix 2.0</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
