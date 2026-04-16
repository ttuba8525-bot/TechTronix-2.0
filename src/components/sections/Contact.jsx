import { motion } from 'framer-motion';
import { Phone, Users, Link as LinkIcon, ExternalLink } from 'lucide-react';

export default function Contact() {
  const contacts = [
    { name: "Vikas A", phone: "95913 59657" },
    { name: "Aishwarya", phone: "74831 26886" },
    { name: "Shankar", phone: "80889 41845" },
    { name: "Sneha", phone: "98861 48919" }
  ];

  return (
    <section id="contact" className="py-24 relative z-10 bg-black/20 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4 uppercase"
          >
            FOR MORE INFO <span className="text-neonBlue text-glow-blue">CONTACT</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit max-w-xl mx-auto">
            Have questions? We're here to help. Reach out to the student coordinators or faculty members.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Organizers */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="bg-cardDark border border-white/10 rounded-2xl p-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-neonBlue/5 rounded-bl-full pointer-events-none" />
               <div className="flex items-center gap-3 mb-6">
                 <Users className="text-neonBlue w-6 h-6" />
                 <h3 className="font-orbitron text-xl font-bold text-white">Student Coordinators</h3>
               </div>
               
               <div className="flex flex-col gap-5">
                 {contacts.map((c, i) => (
                   <div key={i} className="flex justify-between items-center group">
                     <span className="font-outfit text-gray-300 text-lg group-hover:text-neonBlue transition-colors">{c.name}</span>
                     <a href={`tel:+91${c.phone.replace(/\\s/g, '')}`} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                       <span className="font-mono text-sm tracking-wider">+91 {c.phone}</span>
                       <Phone className="w-4 h-4 text-neonBlue/60" />
                     </a>
                   </div>
                 ))}
               </div>
            </div>

            <div className="bg-[#081428]/80 backdrop-blur-md border border-[#7C5CFC]/30 rounded-2xl p-8 shadow-[inset_0_0_20px_rgba(124,92,252,0.05)]">
               <div className="flex items-center gap-3 mb-4">
                 <Users className="text-neonPurple w-6 h-6" />
                 <h3 className="font-orbitron text-lg font-bold text-white">Faculty Coordinators</h3>
               </div>
               <div className="flex flex-col gap-3 font-outfit text-gray-300">
                 <p>Prof. Lakshmi P. K</p>
                 <p>Prof. Jayasheela D. K</p>
               </div>
            </div>
          </motion.div>

          {/* Registration Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            {/* Rule Book Link */}
            <a 
              href="https://techtronix-2-0.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 bg-white/5 rounded-2xl p-6 flex items-center justify-between hover:bg-white/10 hover:border-neonBlue/40 transition-colors cursor-pointer group"
            >
              <div>
                <h4 className="font-orbitron text-lg text-white group-hover:text-neonBlue transition-colors">Event Rule Book</h4>
                <p className="text-gray-400 font-outfit text-sm">View all competition rules and details</p>
              </div>
              <ExternalLink className="text-gray-300 w-6 h-6 group-hover:text-neonBlue transition-colors" />
            </a>

            {/* Register CTA */}
            <div id="register" className="p-8 border border-neonBlue/30 bg-neonBlue/5 rounded-2xl relative overflow-hidden h-full flex flex-col justify-center text-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-neonBlue/10 blur-[60px] pointer-events-none rounded-full" />
              <h4 className="font-orbitron text-2xl font-bold text-white mb-3 relative z-10">Ready to Compete?</h4>
              <p className="text-gray-300 font-outfit mb-8 relative z-10 max-w-sm mx-auto">
                Registrations are handled exclusively through our Google Form. Secure your spot before seats fill up!
              </p>
              
              <a
                href="https://forms.gle/XzcF4f43EeE4oTyu5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full py-4 bg-neonBlue text-black font-orbitron font-bold uppercase tracking-wider text-sm hover:shadow-neon-blue transition-all relative z-10 group"
              >
                <LinkIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                Fill Google Form
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
