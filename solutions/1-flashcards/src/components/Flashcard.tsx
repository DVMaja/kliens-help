/* Itt találod a classokat a nehézség badge színének megváltoztatására */
interface FlashcardProps {
  question: string;
  answer: string;
  difficulty: string;
  showAnswer: boolean;
  onToggle?: () => void;
}

const difficultyColors = {
  Könnyű: "badge-success",
  Közepes: "badge-warning",
  Nehéz: "badge-error",
};

const Flashcard = ({
  question,
  answer,
  difficulty,
  showAnswer,
  onToggle,
}: FlashcardProps) => {
  return (
    <div
      onClick={onToggle}
      className="card bg-base-100 shadow-xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl max-w-md mx-auto min-h-[430px]"
      /* TODO: A kártyára kattintásra a válasz látszódjon */
    >
      <div className="card-body  text-center p-8 flex items-center">
        <h3 className="card-title text-xl mb-6 text-primary">
           {/* TODO: A "Kérdés" vagy a "Válasz" szöveg látszódjon megfelelően a kártyára kattintáskor */}
          {showAnswer ? "Válasz" : "Kérdés"}
        </h3>

        {showAnswer ? (
          <div className="flex flex-col items-center gap-4">
            <p className="text-lg text-gray-600 italic">Kérdés: {question}</p>
            <p className="text-2xl font-bold leading-relaxed">{answer}</p>
          </div>
        ) : (
          <p className="text-4xl font-bold leading-relaxed">{question}</p>
        )}
        <div className="card-actions justify-end">
          {/*TODO: badge színének megadása */}
          <p
            className={`badge badge-outline text-sm italic ${difficultyColors[difficulty]}`}
          >
            Nehézség: {difficulty}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
