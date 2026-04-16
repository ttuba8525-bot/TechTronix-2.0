export default function Footer() {
  return (
    <footer className="relative bg-darkBG border-t border-white/10 pt-16 pb-8 overflow-hidden">
      {/* Neon line at top */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neonBlue to-transparent opacity-50" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-orbitron font-bold text-2xl tracking-wider text-white mb-4">
              TECH<span className="text-neonBlue text-glow-blue">TRONIX</span> 2.0
            </h3>
            <p className="text-gray-400 font-outfit text-sm max-w-sm leading-relaxed mb-6">
              Where Innovation Meets Intelligence. A premium 2-day technical fest organized by the Department of Artificial Intelligence & Machine Learning and AIM (Association Of Intelligent Minds).
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-orbitron text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 font-outfit text-gray-400">
              <li><a href="#about" className="hover:text-neonBlue transition-colors">About Event</a></li>
              <li><a href="#events" className="hover:text-neonBlue transition-colors">Competitions</a></li>
              <li><a href="#schedule" className="hover:text-neonBlue transition-colors">Schedule</a></li>
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="font-orbitron text-lg text-white mb-4">Contact</h4>
            <ul className="space-y-3 font-outfit text-gray-400 text-sm">
              <li>
                <span className="block text-white mb-1">Basaveshwara Engineering College Bagalkote</span>
                Bagalkote, Karnataka
              </li>
            </ul>
          </div>
          
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-sm font-outfit">
          <p>&copy; {new Date().getFullYear()} TechTronix 2.0. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed by TechTronix Team.</p>
        </div>
      </div>
    </footer>
  );
}
