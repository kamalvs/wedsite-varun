import { coupleDetails } from '../../data/weddingData';

const CoupleDetailsSection = () => {
  return (
    <section
      className="py-12 md:py-20 px-4"
      style={{ backgroundColor: '#E8E2DB' }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-800 mb-12 md:mb-16 font-playfair">
          Meet the Couple
        </h2>

        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl">
          {/* Groom Section */}
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-great-vibes">
              {coupleDetails.groom.name}
            </h3>
            <div className="text-gray-600 text-lg space-y-1 font-cormorant">
              <p>
                S/o {coupleDetails.groom.family.father} &{' '}
                {coupleDetails.groom.family.mother}
              </p>
              <p>{coupleDetails.groom.address}</p>
            </div>
          </div>

          {/* Couple Photo Section */}
          <div className="relative flex justify-center mb-12">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src={coupleDetails.groom.photo}
                  alt="Couple Photo"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floral decoration */}
              <div className="absolute -bottom-4 -left-4 w-20 h-20">
                <div className="w-full h-full bg-gradient-to-br from-pink-200 to-rose-300 rounded-full flex items-center justify-center">
                  <div className="text-4xl">🌸</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bride Section */}
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-great-vibes">
              {coupleDetails.bride.name}
            </h3>
            <div className="text-gray-600 text-lg space-y-1 font-cormorant">
              <p>
                D/o {coupleDetails.bride.family.father} &{' '}
                {coupleDetails.bride.family.mother}
              </p>
              <p>{coupleDetails.bride.address}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoupleDetailsSection;
