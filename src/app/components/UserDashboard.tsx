import { ArrowLeft, BookOpen, Clock, Heart, Settings } from 'lucide-react';
import { motion } from 'motion/react';
import { RecipeCard } from './RecipeCard';

interface UserDashboardProps {
  onNavigate: (screen: string, recipe?: any) => void;
}

const savedRecipes = [
  {
    id: 1,
    title: 'Classic Pancakes',
    category: 'Breakfast',
    time: '20 min',
    difficulty: 'Easy',
    image: 'pancakes'
  },
  {
    id: 2,
    title: 'Creamy Carbonara',
    category: 'Pasta',
    time: '25 min',
    difficulty: 'Medium',
    image: 'pasta'
  }
];

const recentRecipes = [
  {
    id: 3,
    title: 'Chocolate Lava Cake',
    category: 'Desserts',
    time: '30 min',
    difficulty: 'Medium',
    image: 'dessert',
    cookedDate: 'Today'
  },
  {
    id: 1,
    title: 'Classic Pancakes',
    category: 'Breakfast',
    time: '20 min',
    difficulty: 'Easy',
    image: 'pancakes',
    cookedDate: 'Yesterday'
  }
];

export function UserDashboard({ onNavigate }: UserDashboardProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--cream)] to-[var(--beige)]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[var(--warm-brown)]/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Home</span>
            </button>

            <h1 className="text-2xl text-[var(--espresso)]">My Dashboard</h1>

            <button className="p-2.5 hover:bg-[var(--beige)] rounded-xl transition-colors">
              <Settings className="w-5 h-5 text-[var(--mocha)]" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl text-[var(--espresso)]">24</span>
            </div>
            <h3 className="text-[var(--mocha)]">Recipes Cooked</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--latte)] to-[var(--warm-brown)] rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl text-[var(--espresso)]">12</span>
            </div>
            <h3 className="text-[var(--mocha)]">Saved Favorites</h3>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--mocha)] to-[var(--espresso)] rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl text-[var(--espresso)]">18h</span>
            </div>
            <h3 className="text-[var(--mocha)]">Total Cooking Time</h3>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-[var(--espresso)]">Recently Cooked</h2>
            <button
              onClick={() => onNavigate('library')}
              className="text-[var(--warm-brown)] hover:text-[var(--mocha)] transition-colors"
            >
              View All →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="absolute -top-2 -right-2 z-10 px-3 py-1 bg-[var(--warm-brown)] text-white text-xs rounded-full shadow-md">
                  {recipe.cookedDate}
                </div>
                <RecipeCard
                  recipe={recipe}
                  onClick={() => onNavigate('cooking', recipe)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Saved Recipes */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl text-[var(--espresso)]">Saved Recipes</h2>
            <button
              onClick={() => onNavigate('library')}
              className="text-[var(--warm-brown)] hover:text-[var(--mocha)] transition-colors"
            >
              View All →
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedRecipes.map((recipe, index) => (
              <motion.div
                key={recipe.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <RecipeCard
                  recipe={recipe}
                  onClick={() => onNavigate('cooking', recipe)}
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Voice Preferences */}
        <section className="mt-8 bg-white rounded-2xl p-6 shadow-md">
          <h2 className="text-xl text-[var(--espresso)] mb-4">Voice Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[var(--espresso)] mb-1">Voice Commands</h3>
                <p className="text-sm text-[var(--mocha)]">Enable hands-free cooking</p>
              </div>
              <button className="w-12 h-7 bg-[var(--warm-brown)] rounded-full relative">
                <div className="absolute right-1 top-1 w-5 h-5 bg-white rounded-full shadow-sm" />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[var(--espresso)] mb-1">Language</h3>
                <p className="text-sm text-[var(--mocha)]">English (US)</p>
              </div>
              <button className="px-4 py-2 bg-[var(--beige)] text-[var(--espresso)] rounded-xl hover:bg-[var(--latte)]/30 transition-all">
                Change
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
