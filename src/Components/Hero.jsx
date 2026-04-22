import React, { useState, useEffect } from "react";

const slides = [
  "https://images.unsplash.com/photo-1483982258113-b72862e6cff6?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1400",
  "https://images.unsplash.com/photo-1585499831588-1b4d39e9a824?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1400",
  "https://images.unsplash.com/photo-1415356838286-df6fd593e8b3?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1400",
];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[420px] sm:h-[500px] overflow-hidden">
      {/* Slides */}
      {slides.map((src, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={src} alt="hero" className="w-full h-full object-cover" />
        </div>
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-dark-900/90" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="inline-flex items-center gap-2 bg-brand-600/20 border border-brand-500/30 rounded-full px-4 py-1.5 text-brand-300 text-sm font-medium mb-6">
          <span className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-pulse" />
          Powered by Unsplash API
        </div>

        <h1 className="font-display text-5xl sm:text-7xl font-bold text-white mb-4 leading-tight">
          Asks<span className="text-gradient">ify</span>
        </h1>

        <p className="text-slate-300 text-lg sm:text-xl font-light max-w-lg">
          Your gateway to millions of stunning, free stock images
        </p>

        {/* Slide indicators */}
        <div className="flex gap-2 mt-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-8 h-2 bg-brand-400"
                  : "w-2 h-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Hero;
