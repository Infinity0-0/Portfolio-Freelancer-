const OceanWaves = () => {
  return (
    <div className="fixed inset-x-0 bottom-0 -z-[5] pointer-events-none h-[35vh] opacity-60">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ow1" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ow2" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ow3" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#5fb8ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#5fb8ff" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path fill="url(#ow3)">
          <animate
            attributeName="d"
            dur="11s"
            repeatCount="indefinite"
            values="
              M0,180 C240,120 480,240 720,180 C960,120 1200,240 1440,180 L1440,400 L0,400 Z;
              M0,190 C240,250 480,130 720,200 C960,270 1200,140 1440,200 L1440,400 L0,400 Z;
              M0,180 C240,120 480,240 720,180 C960,120 1200,240 1440,180 L1440,400 L0,400 Z"
          />
        </path>
        <path fill="url(#ow2)">
          <animate
            attributeName="d"
            dur="8s"
            repeatCount="indefinite"
            values="
              M0,240 C300,190 600,290 900,240 C1140,205 1300,275 1440,240 L1440,400 L0,400 Z;
              M0,250 C300,300 600,200 900,260 C1140,310 1300,210 1440,250 L1440,400 L0,400 Z;
              M0,240 C300,190 600,290 900,240 C1140,205 1300,275 1440,240 L1440,400 L0,400 Z"
          />
        </path>
        <path fill="url(#ow1)">
          <animate
            attributeName="d"
            dur="6s"
            repeatCount="indefinite"
            values="
              M0,310 C300,270 600,350 900,310 C1140,280 1300,340 1440,310 L1440,400 L0,400 Z;
              M0,320 C300,360 600,260 900,330 C1140,370 1300,280 1440,320 L1440,400 L0,400 Z;
              M0,310 C300,270 600,350 900,310 C1140,280 1300,340 1440,310 L1440,400 L0,400 Z"
          />
        </path>
      </svg>
    </div>
  );
};

export default OceanWaves;
