import { motion } from 'framer-motion';
import { GraduationCap, Users, Lightbulb } from 'lucide-react';

export default function Organizers() {
  const cards = [
    {
      icon: <GraduationCap className="w-10 h-10" />,
      title: "Dept. of AI & ML",
      subtitle: "Basaveshwara Engineering College Bagalkote",
      desc: "The Department of Artificial Intelligence & Machine Learning empowers students with cutting-edge knowledge in deep learning, computer vision, and intelligent systems.",
      color: "neonBlue",
      badge: "Primary Organizer"
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "AIM (Association Of Intelligent Minds)",
      subtitle: "College Level Student Association",
      desc: "A vibrant student-led tech association that bridges the gap between academic learning and real-world innovation through workshops, hackathons, and events.",
      color: "neonPurple",
      badge: "In Association With"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Student Council",
      subtitle: "Event Management Team",
      desc: "The dedicated team of passionate students who work tirelessly behind the scenes to make TechTronix 2.0 an unforgettable experience.",
      color: "neonPink",
      badge: "Core Team"
    }
  ];

  return (
    <section id="organizers" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-neonBlue to-neonPurple">ORGANIZERS</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit max-w-xl mx-auto">
            Meet the brilliant minds who make the magic happen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className={`group relative p-8 bg-cardDark border border-white/10 rounded-2xl overflow-hidden transition-all duration-500 hover:border-${card.color}/50`}
            >
              {/* Glowing top border */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-${card.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Background Glow */}
              <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full bg-${card.color}/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              {/* Badge */}
              <span className={`inline-block text-xs font-orbitron text-${card.color} border border-${card.color}/40 px-3 py-1 rounded-full mb-6 uppercase tracking-widest`}>
                {card.badge}
              </span>

              {/* Icon */}
              <div className={`text-${card.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {card.icon}
              </div>

              <h3 className="font-orbitron text-xl font-bold text-white mb-1">{card.title}</h3>
              <p className={`text-${card.color} font-outfit text-sm mb-4 opacity-80`}>{card.subtitle}</p>
              <p className="text-gray-400 font-outfit text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* College Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-8 bg-cardDark border border-white/10 rounded-2xl max-w-2xl mx-auto"
        >
          <p className="text-gray-400 font-outfit text-sm uppercase tracking-widest mb-2">Proudly Presented by</p>
          <h3 className="font-orbitron text-xl font-bold text-white">Basaveshwara Engineering College Bagalkote</h3>
          <p className="text-neonBlue font-outfit mt-1">Bagalkote, Karnataka</p>
        </motion.div>
      </div>
    </section>
  );
}
