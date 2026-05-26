import { ChevronLeft, ChevronRight } from "lucide-react";

interface NavigationProps {
  currentIndex: number;
  totalCards?: number;
  onPrev?: () => void;
  onNext?: () => void;
}

const Navigation = ({
  currentIndex,
  totalCards,
  onPrev,
  onNext,
}: NavigationProps) => {
  return (
    <div className="flex justify-center items-center gap-8 mt-8">
      {/* ELŐZŐ KÁRTYA GOMB TODO: A gombot kattintva a kiválasztott kártya sorszáma csökkenjen */}
      <button onClick={onPrev} className="btn btn-primary btn-circle">
        <ChevronLeft />
      </button>

      {/* KÁRTYA SZÁM */}
      <span className="text-lg font-medium">
        {currentIndex + 1}/{totalCards}
      </span>

      {/* KÖVETKEZŐ KÁRTYA GOMB TODO: A gombot kattintva a kiválasztott kártya sorszáma növekedjen */}
      <button onClick={onNext} className="btn btn-primary btn-circle">
        <ChevronRight />
      </button>
    </div>
  );
};

export default Navigation;
