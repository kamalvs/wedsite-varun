import { wishes } from '../../data/weddingData';

const WishesSection = () => {
  return (
    <section className="py-20 px-4 bg-white hidden md:block">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16 font-playfair">
          Congratulations & Wishes
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {wishes.map((wish) => (
            <div
              key={wish.id}
              className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center mr-3">
                  <span className="text-pink-600 font-semibold">
                    {wish.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 font-playfair">
                    {wish.name}
                  </h4>
                  <p className="text-xs text-gray-500 font-cormorant">
                    {wish.date}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 italic font-cormorant">
                "{wish.message}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WishesSection;
