import { motion } from 'motion/react';
import { ChefHat } from 'lucide-react';

interface VoiceCommandButtonProps {
  onClick: () => void;
}

export function VoiceCommandButton({ onClick }: VoiceCommandButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-full shadow-2xl flex items-center justify-center z-50 hover:scale-110 active:scale-95 transition-transform group"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Pulsing Ring Animation */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[var(--warm-brown)]/30"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Mic with Chef Hat Icon */}
      <div className="relative">
        {/* Chef Hat */}
        <ChefHat className="w-8 h-8 text-white relative z-10" />

        {/* Microphone SVG integrated with chef hat */}
        <svg
          className="w-4 h-4 text-white/90 absolute -bottom-1 left-1/2 -translate-x-1/2"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z" />
          <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z" />
        </svg>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full mb-2 right-0 px-3 py-1.5 bg-[var(--espresso)] text-white text-sm rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Voice Chef
        <div className="absolute top-full right-4 w-2 h-2 bg-[var(--espresso)] rotate-45 -mt-1" />
      </div>
    </motion.button>
  );
}
