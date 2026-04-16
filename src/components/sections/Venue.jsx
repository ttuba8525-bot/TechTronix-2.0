import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Train } from 'lucide-react';

export default function Venue() {
  return (
    <section id="venue" className="py-24 relative z-10 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            THE <span className="text-neonBlue text-glow-blue">VENUE</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit">Find your way to the epicenter of innovation.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden border border-white/10 h-96"
          >
            {/* Neon Glow Border */}
            <div className="absolute inset-0 pointer-events-none z-10 shadow-[inset_0_0_30px_rgba(0,229,200,0.08)]" />
            <iframe
              title="Basaveshwara Engineering College Bagalkote Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3846.3345095506707!2d75.68966921484385!3d16.18455028862637!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc7f2b93b6e7a6b%3A0x9df5df5c7bc1e2c0!2sBasaveshwar%20Engineering%20College!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(200deg) saturate(0.6)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Venue Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="font-orbitron text-2xl font-bold text-white mb-2">
                Basaveshwara Engineering College Bagalkote
              </h3>
              <p className="text-gray-400 font-outfit">
                Basaveshwara Engineering College, Vidyagiri, Bagalkote
              </p>
            </div>

            {[
              {
                icon: <MapPin className="w-5 h-5 text-neonBlue" />,
                label: "Address",
                value: "Basaveshwara Engineering College, Vidyagiri, Bagalkote"
              },
              {
                icon: <Navigation className="w-5 h-5 text-neonPurple" />,
                label: "Event Hub",
                value: "AIML Dept"
              },
              {
                icon: <Clock className="w-5 h-5 text-neonPink" />,
                label: "Event Timings",
                value: "Day 1 & Day 2 — 9:00 AM to 6:00 PM"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 bg-[#081428]/80 backdrop-blur-sm border border-white/5 rounded-none hover:border-[#00E5C8]/40 transition-colors relative group"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%)' }}
              >
                <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#00E5C8]/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 bg-black/50 border border-white/10 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] font-orbitron text-gray-500 font-bold uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-white font-outfit text-sm">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <a
              href="https://maps.google.com/?q=Basaveshwara+Engineering+College+Bagalkote"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-2 px-6 py-3 border border-[#00E5C8] font-orbitron uppercase tracking-wider text-sm overflow-hidden text-[#00E5C8] self-start"
            >
              <div className="absolute inset-0 bg-[#00E5C8] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors">
                <Navigation className="w-4 h-4" />
                Get Directions
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
