import CountdownTimer from '../ui/CountdownTimer';
import { weddingDate, coupleNames } from '../../data/weddingData';

const LandingSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1515715709530-858f7bfa1b10?q=80&w=1203&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          filter: 'blur(2px)',
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold mb-3 md:mb-4 tracking-wider">
            {coupleNames.displayName}
          </h1>
          <div className="text-lg sm:text-xl md:text-2xl mb-2 font-light tracking-widest">
            SAVE THE DATE
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold">
            October 19, 2025
          </div>
        </div>

        <CountdownTimer targetDate={weddingDate} />
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default LandingSection;
