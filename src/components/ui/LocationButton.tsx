interface LocationButtonProps {
  url: string;
  className?: string;
}

const LocationButton = ({ url, className = '' }: LocationButtonProps) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center space-x-2  border-[#000000] text-[#E8E2DB] bg-[#264653] hover:bg-[#1d3640] hover:text-white px-3 py-1.5 rounded-lg text-xs transition-all duration-200 ${className}`}
    >
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path
          fillRule="evenodd"
          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
          clipRule="evenodd"
        />
      </svg>
      <span>Directions</span>
    </a>
  );
};

export default LocationButton;
