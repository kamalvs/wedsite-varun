import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
  isSticky?: boolean;
}

const CountdownTimer = ({
  targetDate,
  isSticky = false,
}: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  useEffect(() => {
    if (!isSticky) return;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      // Show sticky countdown after scrolling 30% of the viewport height
      setIsVisible(scrollY > windowHeight * 0.3);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isSticky]);

  if (isSticky && !isVisible) return null;

  const countdownContent = (
    <div className="flex justify-center space-x-2 sm:space-x-4 md:space-x-8">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div
          key={unit}
          className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4 md:p-6 text-center min-w-[60px] sm:min-w-[80px] md:min-w-[100px]"
        >
          <div className="text-lg sm:text-2xl md:text-4xl font-bold text-white mb-1">
            {value.toString().padStart(2, '0')}
          </div>
          <div className="text-xs sm:text-sm md:text-base text-white/80 uppercase tracking-wider">
            {unit}
          </div>
        </div>
      ))}
    </div>
  );

  if (isSticky) {
    return (
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40">
        <div className="bg-black/20 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-white/30">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-black">
              Time to Wedding:
            </span>
            <div className="flex space-x-2">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div key={unit} className="text-center">
                  <div className="text-lg font-bold text-black">
                    {value.toString().padStart(2, '0')}
                  </div>
                  <div className="text-xs text-black/80 uppercase">{unit}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return countdownContent;
};

export default CountdownTimer;
