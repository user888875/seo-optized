export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Animated Sound Wave Logo */}
      <div className="relative w-8 h-8 flex items-center justify-center">
        <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
          {/* Outer ring */}
          <circle 
            cx="16" cy="16" r="14" 
            stroke="#1DB954" 
            strokeWidth="1.5"
            className="opacity-30"
          />
          {/* Inner sound wave bars */}
          <rect x="8" y="12" width="2" height="8" rx="1" fill="#1DB954">
            <animate attributeName="height" values="6;10;6" dur="1s" repeatCount="indefinite" />
            <animate attributeName="y" values="13;11;13" dur="1s" repeatCount="indefinite" />
          </rect>
          <rect x="12" y="8" width="2" height="16" rx="1" fill="#1DB954">
            <animate attributeName="height" values="14;18;14" dur="0.8s" repeatCount="indefinite" />
            <animate attributeName="y" values="9;7;9" dur="0.8s" repeatCount="indefinite" />
          </rect>
          <rect x="16" y="6" width="2" height="20" rx="1" fill="#1DB954">
            <animate attributeName="height" values="16;20;16" dur="0.9s" repeatCount="indefinite" />
            <animate attributeName="y" values="8;6;8" dur="0.9s" repeatCount="indefinite" />
          </rect>
          <rect x="20" y="10" width="2" height="12" rx="1" fill="#1DB954">
            <animate attributeName="height" values="10;14;10" dur="1.1s" repeatCount="indefinite" />
            <animate attributeName="y" values="11;9;11" dur="1.1s" repeatCount="indefinite" />
          </rect>
          <rect x="24" y="14" width="2" height="4" rx="1" fill="#1DB954">
            <animate attributeName="height" values="4;8;4" dur="1.2s" repeatCount="indefinite" />
            <animate attributeName="y" values="14;12;14" dur="1.2s" repeatCount="indefinite" />
          </rect>
        </svg>
        {/* Glow effect */}
        <div className="absolute inset-0 bg-[#1DB954]/20 blur-xl rounded-full" />
      </div>
      
      {/* Brand Text */}
      <div className="flex flex-col">
        <span className="text-xl font-bold tracking-tight leading-none">
          <span className="text-white">streams</span><span className="text-[#1DB954]">boost</span>
        </span>
        <span className="text-[9px] text-[#A1A1A1] tracking-[0.25em] uppercase mt-0.5">
          Spotify Promotion
        </span>
      </div>
    </div>
  );
}
