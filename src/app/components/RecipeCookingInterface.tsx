import { useState, useEffect } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, RotateCcw, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VoiceCommandButton } from './VoiceCommandButton';

interface RecipeCookingInterfaceProps {
  recipe: any;
  onNavigate: (screen: string) => void;
}

const mockRecipe = {
  title: 'Classic Pancakes',
  totalSteps: 8,
  ingredients: [
    '2 cups all-purpose flour',
    '2 tablespoons sugar',
    '2 teaspoons baking powder',
    '1 teaspoon salt',
    '2 eggs',
    '1¾ cups milk',
    '4 tablespoons melted butter',
    '1 teaspoon vanilla extract'
  ],
  steps: [
    'Mix dry ingredients: Combine flour, sugar, baking powder, and salt in a large bowl.',
    'Whisk wet ingredients: In another bowl, beat eggs, then add milk, melted butter, and vanilla.',
    'Combine mixtures: Pour wet ingredients into dry ingredients and stir until just combined. Small lumps are okay.',
    'Rest the batter: Let the batter rest for 5 minutes while heating your griddle.',
    'Heat the griddle: Preheat a non-stick griddle or pan over medium heat. Lightly grease with butter.',
    'Pour the batter: Use a ¼ cup measure to pour batter onto the griddle.',
    'Cook first side: Cook until bubbles form on the surface and edges look set, about 2-3 minutes.',
    'Flip and finish: Flip carefully and cook for another 1-2 minutes until golden brown. Serve warm!'
  ]
};

export function RecipeCookingInterface({ recipe, onNavigate }: RecipeCookingInterfaceProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const handleNext = () => {
    if (currentStep < mockRecipe.steps.length - 1) {
      setCurrentStep(currentStep + 1);
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (index: number) => {
    setCurrentStep(index);
  };

  const progress = ((currentStep + 1) / mockRecipe.steps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--cream)] to-[var(--beige)] pb-20">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-[var(--warm-brown)]/10 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => onNavigate('library')}
              className="flex items-center gap-2 text-[var(--mocha)] hover:text-[var(--warm-brown)] transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Recipes</span>
            </button>

            <div className="text-center flex-1 mx-8">
              <h1 className="text-xl text-[var(--espresso)] mb-1">{mockRecipe.title}</h1>
              <p className="text-sm text-[var(--mocha)]">
                Step {currentStep + 1} of {mockRecipe.steps.length}
              </p>
            </div>

            <div className="w-32" />
          </div>

          {/* Progress Bar */}
          <div className="mt-4 h-2 bg-[var(--beige)] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[var(--warm-brown)] to-[var(--latte)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Recipe Steps */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[var(--warm-brown)] to-[var(--mocha)] rounded-xl flex items-center justify-center text-white text-xl">
                        {currentStep + 1}
                      </div>
                      <div>
                        <p className="text-sm text-[var(--mocha)]">Current Step</p>
                        <p className="text-xs text-[var(--latte)]">
                          {currentStep + 1} of {mockRecipe.steps.length}
                        </p>
                      </div>
                    </div>

                    {completedSteps.includes(currentStep) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                      >
                        <Check className="w-5 h-5 text-white" />
                      </motion.div>
                    )}
                  </div>

                  <p className="text-2xl leading-relaxed text-[var(--espresso)] mb-8">
                    {mockRecipe.steps[currentStep]}
                  </p>

                  {/* Navigation Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={handlePrevious}
                      disabled={currentStep === 0}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[var(--beige)] text-[var(--espresso)] rounded-xl hover:bg-[var(--latte)]/30 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Previous
                    </button>

                    <button
                      onClick={handleNext}
                      disabled={currentStep === mockRecipe.steps.length - 1}
                      className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-[var(--warm-brown)] text-white rounded-xl hover:bg-[var(--mocha)] transition-all shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* All Steps Overview */}
            <div className="bg-white rounded-3xl shadow-lg p-6">
              <h3 className="text-lg mb-4 text-[var(--espresso)]">All Steps</h3>
              <div className="space-y-2">
                {mockRecipe.steps.map((step, index) => (
                  <button
                    key={index}
                    onClick={() => handleStepClick(index)}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      index === currentStep
                        ? 'bg-[var(--warm-brown)] text-white shadow-md'
                        : completedSteps.includes(index)
                        ? 'bg-green-50 border-2 border-green-200 text-[var(--espresso)]'
                        : 'bg-[var(--beige)]/30 text-[var(--mocha)] hover:bg-[var(--beige)]/60'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                        index === currentStep
                          ? 'bg-white/20 text-white'
                          : completedSteps.includes(index)
                          ? 'bg-green-500 text-white'
                          : 'bg-white text-[var(--mocha)]'
                      }`}>
                        {completedSteps.includes(index) ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <span className="text-sm leading-relaxed">{step}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Ingredients Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-lg p-6 sticky top-24">
              <h3 className="text-lg mb-4 text-[var(--espresso)]">Ingredients</h3>
              <ul className="space-y-3">
                {mockRecipe.ingredients.map((ingredient, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-[var(--mocha)]"
                  >
                    <div className="w-2 h-2 rounded-full bg-[var(--warm-brown)] mt-2 flex-shrink-0" />
                    <span className="leading-relaxed">{ingredient}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-[var(--warm-brown)]/10">
                <p className="text-sm text-[var(--mocha)] mb-3">Voice Commands:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-xs">
                    "Next step"
                  </span>
                  <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-xs">
                    "Previous"
                  </span>
                  <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-xs">
                    "Repeat"
                  </span>
                  <span className="px-3 py-1.5 bg-[var(--beige)] text-[var(--espresso)] rounded-lg text-xs">
                    "Go to step 3"
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Voice Button */}
      <VoiceCommandButton onClick={() => setShowVoiceModal(!showVoiceModal)} />
    </div>
  );
}
