import { useState, useEffect } from 'react';
import { Wish } from '../../types';

interface WishesCarouselProps {
  wishes: Wish[];
}

const WishesCarousel = ({ wishes }: WishesCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % wishes.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [wishes.length]);

  if (wishes.length === 0) return null;

  const currentWish = wishes[currentIndex];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-pink-50 to-transparent z-30 md:hidden">
      <div className="bg-white/90 backdrop-blur-sm p-4 shadow-lg border-t border-pink-200">
        <div className="text-center">
          <h4 className="font-semibold text-gray-800 text-sm mb-1">
            {currentWish.name}
          </h4>
          <p className="text-gray-700 text-sm italic animate-fade-in">
            "{currentWish.message}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default WishesCarousel;
