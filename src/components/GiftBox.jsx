import React from 'react';

const GiftBox = ({ label }) => {
  return (
    <div className="flex flex-col items-center gap-4 bg-[#fdfaf7] p-8 border-t border-primary-dark/10">
      <h3 className="text-xl font-serif text-primary-dark uppercase tracking-widest">Hộp mừng cưới</h3>
      <div className="w-24 h-24 bg-white shadow-md flex items-center justify-center p-4 border border-gray-100">
         {/* Gift Image Placeholder */}
         <div className="text-primary-dark text-xs text-center">GIFT FOR {label}</div>
      </div>
      <span className="text-sm font-bold text-primary-dark uppercase">{label}</span>
    </div>
  );
};

export default GiftBox;
