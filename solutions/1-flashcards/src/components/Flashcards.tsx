import { useState } from "react";
import Flashcard from "./Flashcard";
import Navigation from "./Navigation";
import flashcardsData from "../data/flashcards.json";

const Flashcards = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const selectedCard = flashcardsData[currentCardIndex];

  const handleNext = () => {
    setCurrentCardIndex((prev) =>
      prev === flashcardsData.length - 1 ? 0 : prev + 1,
    );
    setShowAnswer(false);
  };

  const handlePrev = () => {
    setCurrentCardIndex((prev) =>
      prev === 0 ? flashcardsData.length - 1 : prev - 1,
    );
    setShowAnswer(false);
  };

  const toggleAnswer = () => {
    setShowAnswer((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-base-200 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <Flashcard
          question={selectedCard.question}
          answer={selectedCard.answer}
          difficulty={selectedCard.difficulty}
          showAnswer={showAnswer}
          onToggle={toggleAnswer}
        />

        <Navigation
          currentIndex={currentCardIndex}
          totalCards={flashcardsData.length}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>
    </div>
  );
};

export default Flashcards;
