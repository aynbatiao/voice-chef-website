import { ChefHat, Mic, BookOpen, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { VoiceWaveform } from './VoiceWaveform';
import { RecipeCard } from './RecipeCard';

interface LandingPageProps {
  onNavigate: (screen: string, recipe?: any) => void;
}

const featuredRecipes = [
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
  },
  {
    id: 3,
    title: 'Chocolate Lava Cake',
    category: 'Desserts',
    time: '30 min',
    difficulty: 'Medium',
    image: 'dessert'
  }
];

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[var(--warm-brown)]/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-xl flex items-center justify-center">
              <ChefHat className="w-6 h-6 text-[var(--cream)]" />
            </div>
            <h1 className="text-xl text-[var(--espresso)]">Voice Chef</h1>
          </div>
          <nav className="flex items-center gap-6">
            <button
              onClick={() => onNavigate('library')}
              className="text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              Recipes
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              Dashboard
            </button>
            <button
              onClick={() => onNavigate('create')}
              className="px-5 py-2.5 bg-[var(--warm-brown)] text-white rounded-xl hover:bg-[var(--mocha)] transition-all shadow-md hover:shadow-lg"
            >
              Create Recipe
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--beige)] to-[var(--cream)]" />
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238B5E3C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full mb-6">
                <span className="text-sm text-[var(--warm-brown)]">✨ Voice-Assisted Cooking</span>
              </div>
              <h1 className="text-5xl lg:text-6xl mb-6 text-[var(--espresso)] leading-tight">
                Cook Delicious Meals{' '}
                <span className="bg-gradient-to-r from-[var(--warm-brown)] to-[var(--latte)] bg-clip-text text-transparent">
                  Hands-Free
                </span>
              </h1>
              <p className="text-lg text-[var(--mocha)] mb-8 leading-relaxed">
                Your intelligent kitchen companion that guides you through recipes with voice commands.
                Keep your hands clean while cooking with our seamless voice-controlled experience.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <button
                  onClick={() => onNavigate('library')}
                  className="px-8 py-4 bg-[var(--warm-brown)] text-white rounded-2xl hover:bg-[var(--mocha)] transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
                >
                  Start Cooking
                </button>
                <button
                  onClick={() => onNavigate('library')}
                  className="px-8 py-4 bg-white text-[var(--warm-brown)] rounded-2xl hover:bg-[var(--beige)] transition-all shadow-md hover:shadow-lg"
                >
                  Explore Recipes
                </button>
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                  <Mic className="w-4 h-4 text-[var(--warm-brown)]" />
                  <span className="text-sm text-[var(--mocha)]">Voice Commands</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                  <BookOpen className="w-4 h-4 text-[var(--warm-brown)]" />
                  <span className="text-sm text-[var(--mocha)]">Step-by-Step</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                  <TrendingUp className="w-4 h-4 text-[var(--warm-brown)]" />
                  <span className="text-sm text-[var(--mocha)]">Smart Progress</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white rounded-3xl shadow-2xl p-8">
                <VoiceWaveform />
                <div className="mt-6 text-center">
                  <p className="text-sm text-[var(--mocha)] mb-2">Try saying:</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-sm">
                      "Next step"
                    </span>
                    <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-sm">
                      "Repeat"
                    </span>
                    <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-sm">
                      "Set timer"
                    </span>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[var(--latte)] to-[var(--warm-brown)] rounded-full opacity-20 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-full opacity-20 blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl text-[var(--espresso)] mb-2">Featured Recipes</h2>
            <p className="text-[var(--mocha)]">Popular dishes to get you started</p>
          </div>
          <button
            onClick={() => onNavigate('library')}
            className="text-[var(--warm-brown)] hover:text-[var(--mocha)] transition-colors"
          >
            View All →
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <RecipeCard
                recipe={recipe}
                onClick={() => onNavigate('cooking', recipe)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-16 border-y border-[var(--warm-brown)]/10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl text-center text-[var(--espresso)] mb-12">
            How Voice Chef Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-[var(--espresso)]">Choose Recipe</h3>
              <p className="text-[var(--mocha)] leading-relaxed">
                Browse our collection or create your own voice-activated recipes
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--latte)] to-[var(--warm-brown)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Mic className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-[var(--espresso)]">Cook Hands-Free</h3>
              <p className="text-[var(--mocha)] leading-relaxed">
                Use voice commands to navigate steps while your hands are busy
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-[var(--mocha)] to-[var(--espresso)] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <ChefHat className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl mb-3 text-[var(--espresso)]">Enjoy Your Meal</h3>
              <p className="text-[var(--mocha)] leading-relaxed">
                Follow the guided experience and create delicious dishes effortlessly
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
