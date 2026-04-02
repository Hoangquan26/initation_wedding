import React from 'react';

const Hero = ({ names, date, subtitle }) => {
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center bg-white p-8 overflow-hidden font-serif">
      <div className="border border-primary-dark p-12 max-w-2xl w-full relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-4 text-xs tracking-widest text-[#7d8a68]">
          YOU ARE THE LOVE OF MY LIFE
        </div>
        
        <h2 className="text-xl italic text-primary-dark mb-4">WE Got Married</h2>
        <h1 className="text-6xl font-bold text-primary-dark mb-8 leading-tight">
          {names}
        </h1>
        <div className="text-2xl font-serif tracking-[0.2em] mb-4">
          {date}
        </div>
        <p className="text-sm italic text-gray-500 mt-4">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default Hero;
