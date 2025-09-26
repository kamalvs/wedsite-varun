import { eventDetails, mapLocations } from '../../data/weddingData';
import LocationButton from '../ui/LocationButton';

const ProgramDetailsSection = () => {
  return (
    <section
      className="py-12 md:py-20 px-4"
      style={{ backgroundColor: '#E8E2DB' }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-800 mb-8 md:mb-16 font-playfair">
          Wedding Program
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {eventDetails.map((event, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-6 md:p-8"
            >
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden bg-pink-100 flex items-center justify-center">
                  <img
                    src={event.icon}
                    alt={index === 0 ? 'Wedding Ceremony' : 'Reception'}
                    className="w-full h-full object-cover"
                    onLoad={() =>
                      console.log('Wedding icon loaded successfully')
                    }
                    onError={(e) => {
                      console.log(
                        'Wedding icon failed to load, showing fallback'
                      );
                      const target = e.currentTarget;
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) {
                        target.style.display = 'none';
                        fallback.style.display = 'flex';
                      }
                    }}
                  />
                  <div className="text-2xl hidden">
                    {index === 0 ? '💒' : '🎉'}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4 font-playfair">
                  {index === 0 ? 'Wedding Ceremony' : 'Reception'}
                </h3>
                <div className="space-y-2 text-gray-600 font-cormorant">
                  <p className="text-lg font-semibold">{event.date}</p>
                  <p className="text-xl">{event.time}</p>
                  <p className="text-lg">{event.venue}</p>
                  <p className="text-sm">{event.address}</p>
                </div>
                <div className="mt-4">
                  <LocationButton
                    url={
                      index === 0
                        ? mapLocations.wedding
                        : mapLocations.reception
                    }
                    className="w-full justify-center"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramDetailsSection;
