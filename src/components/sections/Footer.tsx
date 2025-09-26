import { coupleNames } from '../../data/weddingData';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4 font-great-vibes">
          {coupleNames.displayName}
        </h3>
        <p className="text-gray-300 mb-6 font-cormorant">
          Thank you for being part of our special day!
        </p>
      </div>
    </footer>
  );
};

export default Footer;
