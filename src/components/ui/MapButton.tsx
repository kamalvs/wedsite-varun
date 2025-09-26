import { mapLocations } from '../../data/weddingData';

interface MapButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const MapButton = ({ isOpen, onToggle, onClose }: MapButtonProps) => {
  return (
    <>
      {/* Map Button */}
      <button
        onClick={onToggle}
        className="fixed bottom-6 right-6 bg-[#4285F4] hover:bg-[#3367D6] text-white w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-40"
        aria-label="Open map locations"
      >
        <svg
          className="w-6 h-6 mx-auto"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Tooltip Cards */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-30" onClick={onClose}></div>

          {/* Tooltip Cards */}
          <div className="fixed bottom-20 right-6 z-40 space-y-2">
            {/* Wedding Card */}
            <a
              href={mapLocations.wedding}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#264653] rounded-lg shadow-lg p-3 w-40 border border-gray-200 hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            >
              <svg
                className="w-4 h-4 text-[#E8E2DB]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-white text-sm font-medium">
                Go to Wedding
              </span>
            </a>

            {/* Reception Card */}
            <a
              href={mapLocations.reception}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#264653]  rounded-lg shadow-lg p-3 w-40 border border-gray-200 hover:shadow-xl transition-all duration-200 flex items-center space-x-2"
            >
              <svg
                className="w-4 h-4 text-[#E8E2DB]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-white text-sm font-medium">
                Go to Reception
              </span>
            </a>
          </div>
        </>
      )}
    </>
  );
};

export default MapButton;
