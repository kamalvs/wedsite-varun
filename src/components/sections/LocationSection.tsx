import { venues, mapLocations } from '../../data/weddingData';
import LocationButton from '../ui/LocationButton';

const LocationSection = () => {
  return (
    <section
      className="py-12 md:py-20 px-4"
      style={{ backgroundColor: '#E8E2DB' }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-800 mb-8 md:mb-16 font-playfair">
          Wedding Venues
        </h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {venues.map((venue, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div
                className="h-64 bg-cover bg-center"
                style={{
                  backgroundImage: `url('${venue.imageUrl}')`,
                }}
              ></div>
              <div className="p-4 md:p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2 font-playfair">
                  {venue.name}
                </h3>
                <p className="text-gray-600 mb-4 font-cormorant">
                  {venue.description}
                </p>
                <div className="text-sm text-gray-500 mb-4 font-cormorant">
                  <p>{venue.address.split(', ')[0]}</p>
                  <p>{venue.address.split(', ').slice(1).join(', ')}</p>
                </div>
                <LocationButton
                  url={
                    index === 0 ? mapLocations.wedding : mapLocations.reception
                  }
                  className="w-full justify-center"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
