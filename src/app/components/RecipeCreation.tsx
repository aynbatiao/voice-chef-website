import { useState } from 'react';
import { ArrowLeft, Mic, Plus, X, Globe, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RecipeCreationProps {
  onNavigate: (screen: string) => void;
}

export function RecipeCreation({ onNavigate }: RecipeCreationProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [cookingTime, setCookingTime] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [isPublic, setIsPublic] = useState(false);
  const [ingredients, setIngredients] = useState<string[]>(['']);
  const [steps, setSteps] = useState<string[]>(['']);
  const [isListening, setIsListening] = useState(false);

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const updateIngredient = (index: number, value: string) => {
    const updated = [...ingredients];
    updated[index] = value;
    setIngredients(updated);
  };

  const addStep = () => {
    setSteps([...steps, '']);
  };

  const removeStep = (index: number) => {
    setSteps(steps.filter((_, i) => i !== index));
  };

  const updateStep = (index: number, value: string) => {
    const updated = [...steps];
    updated[index] = value;
    setSteps(updated);
  };

  const handleVoiceDictation = () => {
    setIsListening(!isListening);
    // Voice dictation logic would go here
  };

  const handleSaveRecipe = () => {
    // Save recipe logic
    onNavigate('library');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--cream)] to-[var(--beige)]">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[var(--warm-brown)]/10 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('library')}
              className="flex items-center gap-2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Cancel</span>
            </button>

            <h1 className="text-2xl text-[var(--espresso)]">Create Recipe</h1>

            <button
              onClick={handleSaveRecipe}
              className="px-5 py-2.5 bg-[var(--warm-brown)] text-white rounded-xl hover:bg-[var(--mocha)] transition-all shadow-md"
            >
              Save Recipe
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Voice Dictation Banner */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-gradient-to-r from-[var(--warm-brown)] to-[var(--mocha)] text-white rounded-2xl shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="w-3 h-3 bg-white rounded-full"
                  />
                  <span>Listening... Speak your recipe instructions</span>
                </div>
                <button
                  onClick={handleVoiceDictation}
                  className="px-4 py-2 bg-white/20 rounded-lg hover:bg-white/30 transition-colors"
                >
                  Stop
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h2 className="text-xl text-[var(--espresso)] mb-4">Basic Information</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-[var(--espresso)] mb-2">Recipe Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Classic Chocolate Chip Cookies"
                    className="w-full px-4 py-3 bg-[var(--beige)]/30 border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] placeholder:text-[var(--mocha)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[var(--espresso)] mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-4 py-3 bg-[var(--beige)]/30 border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30"
                    >
                      <option value="">Select category</option>
                      <option value="Breakfast">Breakfast</option>
                      <option value="Lunch">Lunch</option>
                      <option value="Dinner">Dinner</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Pasta">Pasta</option>
                      <option value="Salads">Salads</option>
                      <option value="Drinks">Drinks</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[var(--espresso)] mb-2">Cooking Time</label>
                    <input
                      type="text"
                      value={cookingTime}
                      onChange={(e) => setCookingTime(e.target.value)}
                      placeholder="e.g., 30 min"
                      className="w-full px-4 py-3 bg-[var(--beige)]/30 border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] placeholder:text-[var(--mocha)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[var(--espresso)] mb-2">Difficulty</label>
                  <div className="flex gap-3">
                    {['Easy', 'Medium', 'Hard'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setDifficulty(level)}
                        className={`flex-1 px-4 py-3 rounded-xl transition-all ${
                          difficulty === level
                            ? 'bg-[var(--warm-brown)] text-white shadow-md'
                            : 'bg-[var(--beige)]/30 text-[var(--mocha)] hover:bg-[var(--beige)]'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Ingredients */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl text-[var(--espresso)]">Ingredients</h2>
                <button
                  onClick={addIngredient}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--beige)] text-[var(--espresso)] rounded-xl hover:bg-[var(--latte)]/30 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add
                </button>
              </div>

              <div className="space-y-3">
                {ingredients.map((ingredient, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-[var(--beige)] rounded-lg flex items-center justify-center text-[var(--espresso)] text-sm">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      value={ingredient}
                      onChange={(e) => updateIngredient(index, e.target.value)}
                      placeholder="e.g., 2 cups all-purpose flour"
                      className="flex-1 px-4 py-3 bg-[var(--beige)]/30 border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] placeholder:text-[var(--mocha)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30"
                    />
                    {ingredients.length > 1 && (
                      <button
                        onClick={() => removeIngredient(index)}
                        className="flex-shrink-0 w-8 h-8 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Steps */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl text-[var(--espresso)]">Instructions</h2>
                <button
                  onClick={addStep}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--beige)] text-[var(--espresso)] rounded-xl hover:bg-[var(--latte)]/30 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  Add Step
                </button>
              </div>

              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-lg flex items-center justify-center text-white text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <textarea
                          value={step}
                          onChange={(e) => updateStep(index, e.target.value)}
                          placeholder={`Step ${index + 1}: Describe what to do...`}
                          rows={3}
                          className="w-full px-4 py-3 bg-[var(--beige)]/30 border border-[var(--warm-brown)]/20 rounded-xl text-[var(--espresso)] placeholder:text-[var(--mocha)]/50 focus:outline-none focus:ring-2 focus:ring-[var(--warm-brown)]/30 resize-none"
                        />
                      </div>
                      {steps.length > 1 && (
                        <button
                          onClick={() => removeStep(index)}
                          className="flex-shrink-0 w-8 h-8 bg-red-50 text-red-500 rounded-lg hover:bg-red-100 transition-colors flex items-center justify-center"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Voice Dictation */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-lg text-[var(--espresso)] mb-3">Voice Dictation</h3>
              <p className="text-sm text-[var(--mocha)] mb-4">
                Use voice to quickly add your recipe details
              </p>
              <button
                onClick={handleVoiceDictation}
                className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-all ${
                  isListening
                    ? 'bg-red-500 text-white shadow-lg'
                    : 'bg-[var(--warm-brown)] text-white hover:bg-[var(--mocha)] shadow-md'
                }`}
              >
                <Mic className="w-5 h-5" />
                {isListening ? 'Stop Dictation' : 'Start Dictation'}
              </button>
            </div>

            {/* Privacy Settings */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <h3 className="text-lg text-[var(--espresso)] mb-4">Privacy</h3>

              <div className="space-y-3">
                <button
                  onClick={() => setIsPublic(false)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                    !isPublic
                      ? 'bg-[var(--warm-brown)] text-white shadow-md'
                      : 'bg-[var(--beige)]/30 text-[var(--mocha)] hover:bg-[var(--beige)]'
                  }`}
                >
                  <Lock className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Private</div>
                    <div className="text-xs opacity-80">Only you can see this</div>
                  </div>
                </button>

                <button
                  onClick={() => setIsPublic(true)}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                    isPublic
                      ? 'bg-[var(--warm-brown)] text-white shadow-md'
                      : 'bg-[var(--beige)]/30 text-[var(--mocha)] hover:bg-[var(--beige)]'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <div className="text-left">
                    <div className="font-medium">Public</div>
                    <div className="text-xs opacity-80">Anyone can view</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-gradient-to-br from-[var(--latte)]/20 to-[var(--warm-brown)]/10 rounded-2xl p-6">
              <h3 className="text-lg text-[var(--espresso)] mb-3">Tips for Voice Dictation</h3>
              <ul className="space-y-2 text-sm text-[var(--mocha)]">
                <li className="flex items-start gap-2">
                  <span className="text-[var(--warm-brown)] mt-1">•</span>
                  <span>Speak clearly and at a natural pace</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--warm-brown)] mt-1">•</span>
                  <span>Say "new ingredient" to add items</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--warm-brown)] mt-1">•</span>
                  <span>Say "next step" to move forward</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[var(--warm-brown)] mt-1">•</span>
                  <span>Review and edit after dictation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
