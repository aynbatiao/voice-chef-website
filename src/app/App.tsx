import { useState, useEffect } from "react";
import { LandingPage } from "./components/LandingPage";
import { RecipeCookingInterface } from "./components/RecipeCookingInterface";
import { RecipeLibrary } from "./components/RecipeLibrary";
import { UserDashboard } from "./components/UserDashboard";
import { RecipeCreation } from "./components/RecipeCreation";

type Screen = "landing" | "cooking" | "library" | "dashboard" | "create";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);

  const [isListening, setIsListening] = useState(false);
  const [pendingAction, setPendingAction] = useState<string | null>(null);

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    speechSynthesis.speak(utterance);
  };

  const startContinuousListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.error("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      console.log("Voice Chef is listening...");
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript.toLowerCase();

      console.log("User said:", transcript);

      // Wake word
      if (
        transcript.includes("hey voice chef") ||
        transcript.includes("voice chef")
      ) {
        speak("I'm listening.");

        // REMOVE wake words from command
        const cleanedTranscript = transcript
          .replace("hey voice chef", "")
          .replace("voice chef", "")
          .trim();

        // COMMANDS AFTER WAKE WORD
        if (cleanedTranscript.includes("dashboard")) {
          speak("Do you want me to open dashboard?");
          setPendingAction("dashboard");
        } else if (cleanedTranscript.includes("recipe")) {
          speak("Do you want me to open recipes?");
          setPendingAction("library");
        } else if (cleanedTranscript.includes("create")) {
          speak("Do you want me to create a recipe?");
          setPendingAction("create");
        } else if (cleanedTranscript.includes("home")) {
          speak("Do you want me to go home?");
          setPendingAction("landing");
        }

        return;
      }

      // Confirmation system
      if (pendingAction !== null) {
        if (
          transcript.includes("yes") ||
          transcript.includes("yeah") ||
          transcript.includes("confirm") ||
          transcript.includes("okay")
        ) {
          const actionToExecute = pendingAction;

          setPendingAction(null);

          executeAction(actionToExecute);

          return;
        }

        if (transcript.includes("no") || transcript.includes("cancel")) {
          speak("Okay, cancelled.");

          setPendingAction(null);

          return;
        }
      }

      // Commands
      if (transcript.includes("dashboard")) {
        speak("Do you want me to open dashboard?");
        setPendingAction("dashboard");
      } else if (transcript.includes("recipe")) {
        speak("Do you want me to open recipes?");
        setPendingAction("library");
      } else if (transcript.includes("create")) {
        speak("Do you want me to create a recipe?");
        setPendingAction("create");
      } else if (transcript.includes("home")) {
        speak("Do you want me to go home?");
        setPendingAction("landing");
      }
    };

    recognition.onerror = (event: any) => {
      console.error(event.error);
    };

    recognition.onend = () => {
      recognition.start();
    };

    recognition.start();
  };

  const executeAction = (action: string) => {
    navigateToScreen(action);

    speak(`Opening ${action}`);
  };

  useEffect(() => {
    startContinuousListening();
  }, []);

  const navigateToScreen = (screen: string, recipe?: any) => {
    setCurrentScreen(screen as Screen);
    if (recipe) setSelectedRecipe(recipe);
  };

  return (
    <div className="min-h-screen bg-[var(--cream)]">
      {currentScreen === "landing" && (
        <LandingPage onNavigate={navigateToScreen} />
      )}

      {currentScreen === "cooking" && (
        <RecipeCookingInterface
          recipe={selectedRecipe}
          onNavigate={navigateToScreen}
        />
      )}

      {currentScreen === "library" && (
        <RecipeLibrary onNavigate={navigateToScreen} />
      )}

      {currentScreen === "dashboard" && (
        <UserDashboard onNavigate={navigateToScreen} />
      )}

      {currentScreen === "create" && (
        <RecipeCreation onNavigate={navigateToScreen} />
      )}
    </div>
  );
}
