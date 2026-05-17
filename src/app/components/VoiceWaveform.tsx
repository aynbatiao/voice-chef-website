import { motion } from 'motion/react';

export function VoiceWaveform() {
  const bars = Array.from({ length: 40 });

  return (
    <div className="relative">
      <div className="flex items-center justify-center gap-1 h-32 bg-gradient-to-br from-[var(--beige)] to-white rounded-2xl p-8">
        {bars.map((_, i) => (
          <motion.div
            key={i}
            className="w-1.5 bg-gradient-to-t from-[var(--warm-brown)] to-[var(--latte)] rounded-full"
            animate={{
              height: [
                Math.random() * 40 + 20,
                Math.random() * 60 + 30,
                Math.random() * 40 + 20,
              ],
            }}
            transition={{
              duration: 0.6 + Math.random() * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center"
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
