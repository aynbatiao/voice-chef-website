import { Clock, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface RecipeCardProps {
  recipe: {
    id: number;
    title: string;
    category: string;
    time: string;
    difficulty: string;
    image: string;
  };
  onClick: () => void;
}

export function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  const getImageGradient = (type: string) => {
    const gradients: Record<string, string> = {
      pancakes: 'from-amber-400 to-orange-500',
      pasta: 'from-yellow-300 to-amber-400',
      dessert: 'from-pink-400 to-rose-500',
      default: 'from-[var(--latte)] to-[var(--warm-brown)]',
    };
    return gradients[type] || gradients.default;
  };

  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.02 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer group"
    >
      <div className={`h-48 bg-gradient-to-br ${getImageGradient(recipe.image)} relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm text-[var(--espresso)]">
          {recipe.category}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/40 text-6xl">🍳</div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-xl mb-3 text-[var(--espresso)] group-hover:text-[var(--warm-brown)] transition-colors">
          {recipe.title}
        </h3>

        <div className="flex items-center gap-4 text-sm text-[var(--mocha)]">
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            <span>{recipe.time}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4" />
            <span>{recipe.difficulty}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
