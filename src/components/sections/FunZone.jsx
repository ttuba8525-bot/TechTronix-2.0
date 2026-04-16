import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const GRID_SIZE = 6;

function generateGrid() {
  const grid = [];
  for (let i = 0; i < GRID_SIZE; i++) {
    grid.push([]);
    for (let j = 0; j < GRID_SIZE; j++) {
      grid[i].push(Math.random() > 0.5 ? 1 : 0);
    }
  }
  return grid;
}

export default function FunZone() {
  const [grid, setGrid] = useState(generateGrid);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('Click glowing cells to score!');

  useEffect(() => {
    const interval = setInterval(() => {
      setGrid(prev =>
        prev.map(row => row.map(_ => Math.random() > 0.5 ? 1 : 0))
      );
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handleCellClick = (row, col) => {
    if (grid[row][col] === 1) {
      setScore(s => s + 1);
      setMessage(`⚡ Cell captured! Score: ${score + 1}`);
      const newGrid = grid.map((r, ri) => r.map((c, ci) => ri === row && ci === col ? 0 : c));
      setGrid(newGrid);
    } else {
      setMessage('❌ Missed! Click the glowing cells.');
    }
  };

  return (
    <section id="funzone" className="py-24 relative z-10 bg-black/40 border-y border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-4"
          >
            THE <span className="text-neonPink" style={{ textShadow: '0 0 10px #FF007F, 0 0 20px #FF007F' }}>FUN ZONE</span>
          </motion.h2>
          <p className="text-gray-400 font-outfit max-w-xl mx-auto">
            Quick reflexes needed. Capture the glowing cells before they disappear!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          {/* Grid Game */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-6"
          >
            <div
              className="grid gap-2"
              style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
            >
              {grid.map((row, ri) =>
                row.map((cell, ci) => (
                  <motion.button
                    key={`${ri}-${ci}`}
                    animate={cell === 1 ? {
                      boxShadow: ['0 0 0px #00F0FF', '0 0 15px #00F0FF', '0 0 0px #00F0FF'],
                      backgroundColor: ['rgba(0,240,255,0.1)', 'rgba(0,240,255,0.4)', 'rgba(0,240,255,0.1)']
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                    onClick={() => handleCellClick(ri, ci)}
                    className={`w-12 h-12 rounded border cursor-pointer transition-all duration-300 ${
                      cell === 1
                        ? 'border-neonBlue bg-neonBlue/20'
                        : 'border-white/5 bg-white/5 hover:bg-white/10'
                    }`}
                  />
                ))
              )}
            </div>

            <div className="text-center">
              <p className="font-outfit text-gray-300 text-sm mb-2">{message}</p>
              <div className="flex items-center gap-4 justify-center">
                <span className="font-orbitron text-neonBlue text-2xl font-bold">{String(score).padStart(3, '0')}</span>
                <button
                  onClick={() => { setScore(0); setMessage('Click glowing cells to score!'); setGrid(generateGrid()); }}
                  className="text-xs font-orbitron px-4 py-2 border border-white/20 text-white hover:border-neonBlue hover:text-neonBlue transition-all uppercase tracking-wider"
                >
                  Reset
                </button>
              </div>
            </div>
          </motion.div>

          {/* Fun Facts Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6 max-w-sm w-full"
          >
            <h3 className="font-orbitron text-2xl text-white">Quick AI Facts</h3>
            {[
              { fact: "GPT-4 has ~1 trillion parameters", color: "neonBlue" },
              { fact: "It took AlphaGo just 40 days to master Go", color: "neonPurple" },
              { fact: "Neural networks were inspired by the human brain", color: "neonPink" },
              { fact: "The first chatbot, ELIZA, was created in 1966", color: "green-400" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02, x: 4 }}
                className="flex items-center gap-4 p-4 bg-cardDark border border-white/10 rounded-lg hover:border-white/30 transition-all cursor-default"
              >
                <div className={`w-2 h-12 rounded-full bg-${item.color} shrink-0`} />
                <p className="font-outfit text-gray-300 text-sm">{item.fact}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
