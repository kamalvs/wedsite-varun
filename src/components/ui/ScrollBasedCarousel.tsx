import { useState, useEffect } from 'react';
import { Wish } from '../../types';

interface ScrollBasedCarouselProps {
  wishes: Wish[];
}

const ScrollBasedCarousel = ({ wishes }: ScrollBasedCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Show carousel after scrolling 20% of the viewport height
      setIsVisible(scrollY > windowHeight * 0.2);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % wishes.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [wishes.length, isVisible]);

  if (wishes.length === 0 || !isVisible) return null;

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

export default ScrollBasedCarousel;
