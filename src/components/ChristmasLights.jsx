import React from 'react';

const BULB_COLORS = ['#D4AF37', '#FFFDF7', '#E04B4B', '#F7DC88', '#3E9A6F'];

export default function ChristmasLights({ lightsOn = true }) {
  const bulbs = Array.from({ length: 24 }, (_, idx) => ({
    id: idx,
    color: BULB_COLORS[idx % BULB_COLORS.length],
    delay: (idx * 0.19) % 2.4,
    drop: idx % 2 === 0 ? 10 : 18,
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-20 overflow-hidden"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="h-7 w-full opacity-70 sm:h-9"
      >
        <path
          d="M0,6 Q150,28 300,8 T600,10 T900,8 T1200,12"
          fill="none"
          stroke="rgba(212, 175, 55, 0.35)"
          strokeWidth="1.4"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-around px-1">
        {bulbs.map((bulb) => (
          <div
            key={bulb.id}
            className="flex flex-col items-center"
            style={{ marginTop: `${bulb.drop * 0.55}px` }}
          >
            <span className="h-1.5 w-1.5 rounded-t-[2px] bg-[#2a2314]" />
            <span
              className={`h-2.5 w-2 rounded-full transition-all duration-1000 ${
                lightsOn ? 'animate-twinkle' : 'opacity-20'
              }`}
              style={{
                backgroundColor: lightsOn ? bulb.color : '#2c3d35',
                boxShadow: lightsOn ? `0 0 10px 2px ${bulb.color}` : 'none',
                animationDelay: `${bulb.delay}s`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
