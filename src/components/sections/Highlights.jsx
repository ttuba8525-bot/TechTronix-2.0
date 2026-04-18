import { motion } from 'framer-motion';

export default function Highlights() {
  const schedule = [
    {
      day: "Day 1 — April 21",
      events: [
        { time: "12:15 PM - 01:00 PM", title: "Inauguration Ceremony", type: "Main" },
        { time: "01:00 PM - 02:00 PM", title: "Lunch Break", type: "Break" },
        { time: "02:00 PM - 03:00 PM", title: "DataRush — Data Analysis Challenge", type: "Competition" },
        { time: "03:30 PM - 05:00 PM", title: "BreachHunt — Cyber Escape Challenge", type: "Competition" },
        { time: "05:00 PM - 07:00 PM", title: "PromptKraft — Web Design Challenge", type: "Competition" }
      ]
    },
    {
      day: "Day 2 — April 22",
      events: [
        { time: "12:00 PM - 01:00 PM", title: "Output Arena — Code Prediction Challenge", type: "Competition" },
        { time: "01:00 PM - 02:00 PM", title: "Lunch Break", type: "Break" },
        { time: "02:00 PM - 03:30 PM", title: "AlgoBid — Strategic Auction Challenge", type: "Competition" },
        { time: "05:00 PM - 06:00 PM", title: "The Founder's Stage — Pitch Competition", type: "Main" },
        { time: "06:00 PM - 07:00 PM", title: "Valedictory Ceremony", type: "Main" }
      ]
    }
  ];

  return (
    <section id="schedule" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            EVENT <span className="text-neonPurple text-glow-purple">HIGHLIGHTS</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit">Detailed itinerary for the 2-day tech marathon.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {schedule.map((dayData, dayIndex) => (
            <div key={dayIndex}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-orbitron font-bold text-white mb-8 border-b border-white/10 pb-4 inline-block"
              >
                {dayData.day}
              </motion.h3>

              <div className="relative border-l-2 border-white/10 pl-8 space-y-8">
                {dayData.events.map((event, eventIndex) => (
                  <motion.div 
                    key={eventIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: eventIndex * 0.1 }}
                    className="relative group"
                  >
                    {/* Timeline Node */}
                    <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[#030B14] border-2 transition-all ${eventIndex % 2 === 0 ? 'border-[#00E5C8] group-hover:bg-[#00E5C8]' : 'border-[#7C5CFC] group-hover:bg-[#7C5CFC]'}`} style={{ boxShadow: `0 0 10px ${eventIndex % 2 === 0 ? 'rgba(0,229,200,0.5)' : 'rgba(124,92,252,0.5)'}` }} />
                    
                    <div className={`bg-[#081428]/80 p-5 rounded-lg border border-white/5 transition-colors ${eventIndex % 2 === 0 ? 'group-hover:border-[#00E5C8]/40' : 'group-hover:border-[#7C5CFC]/40'}`}>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                        <span className={`font-orbitron text-sm tracking-wider font-semibold ${eventIndex % 2 === 0 ? 'text-[#00E5C8]' : 'text-[#7C5CFC]'}`}>
                          {event.time}
                        </span>
                        <span className={`text-xs font-outfit px-2 py-1 rounded uppercase tracking-wider ${
                          event.type === 'Competition' ? 'bg-[#FF3A5C]/20 text-[#FF3A5C]' :
                          event.type === 'Main' ? 'bg-[#00E5C8]/20 text-[#00E5C8]' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {event.type}
                        </span>
                      </div>
                      <h4 className="text-white font-outfit text-lg">{event.title}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
