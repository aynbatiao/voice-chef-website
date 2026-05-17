import { useState } from 'react';
import { Search, Filter, ArrowLeft, Mic } from 'lucide-react';
import { RecipeCard } from './RecipeCard';
import { motion } from 'motion/react';

interface RecipeLibraryProps {
  onNavigate: (screen: string, recipe?: any) => void;
}

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Pasta', 'Salads', 'Drinks'];

const allRecipes = [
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
  },
  {
    id: 4,
    title: 'Greek Salad',
    category: 'Salads',
    time: '15 min',
    difficulty: 'Easy',
    image: 'default'
  },
  {
    id: 5,
    title: 'Iced Mocha',
    category: 'Drinks',
    time: '10 min',
    difficulty: 'Easy',
    image: 'default'
  },
  {
    id: 6,
    title: 'Chicken Parmigiana',
    category: 'Dinner',
    time: '45 min',
    difficulty: 'Hard',
    image: 'default'
  },
  {
    id: 7,
    title: 'Avocado Toast',
    category: 'Breakfast',
    time: '10 min',
    difficulty: 'Easy',
    image: 'default'
  },
  {
    id: 8,
    title: 'Tiramisu',
    category: 'Desserts',
    time: '40 min',
    difficulty: 'Medium',
    image: 'dessert'
  },
  {
    id: 9,
    title: 'Caesar Salad',
    category: 'Salads',
    time: '20 min',
    difficulty: 'Easy',
    image: 'default'
  }
];

export function RecipeLibrary({ onNavigate }: RecipeLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRecipes = allRecipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'All' || recipe.category === selectedCategory;
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--cream)] to-[var(--beige)]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[var(--warm-brown)]/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Home</span>
            </button>

            <h1 className="text-2xl text-[var(--espresso)]">Recipe Library</h1>

            <button
              onClick={() => onNavigate('create')}
              className="px-5 py-2.5 bg-[var(--warm-brown)] text-white rounded-xl hover:bg-[var(--mocha)] transition-all shadow-md"
            >
              + Create Recipe
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--mocha)]" />
            <input
              type="text"
              placeholder="Search recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3 bg-white border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] placeholder:text-[var(--mocha)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors">
              <Mic className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Category Filters */}
        <div className="mb-8 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2.5 rounded-xl whitespace-nowrap transition-all ${
                selectedCategory === category
                  ? 'bg-[var(--warm-brown)] text-white shadow-md'
                  : 'bg-white text-[var(--mocha)] hover:bg-[var(--beige)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Recipe Grid */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[var(--mocha)]">
              {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'} found
            </p>
            <button className="flex items-center gap-2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors">
              <Filter className="w-4 h-4" />
              <span className="text-sm">Sort by</span>
            </button>
          </div>

          {filteredRecipes.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <RecipeCard
                    recipe={recipe}
                    onClick={() => onNavigate('cooking', recipe)}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-[var(--beige)] rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-10 h-10 text-[var(--mocha)]" />
              </div>
              <h3 className="text-xl text-[var(--espresso)] mb-2">No recipes found</h3>
              <p className="text-[var(--mocha)]">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
