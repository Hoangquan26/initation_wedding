import React from 'react';

const RSVP = ({ title, options }) => {
  return (
    <div className="bg-[#4a5d3f] text-white p-12 text-center font-serif">
      <h2 className="text-3xl mb-8 uppercase tracking-widest">{title}</h2>
      <p className="mb-8 italic">Bạn sẽ tham dự chứ?</p>
      
      <form className="max-w-md mx-auto space-y-4">
        {options.map((opt, idx) => (
          <div key={idx} className="flex items-center gap-2 border border-white/30 p-4 rounded-full hover:bg-white/10 transition-colors">
            <input type="radio" id={`opt-${idx}`} name="rsvp" className="w-4 h-4" />
            <label htmlFor={`opt-${idx}`} className="text-sm">{opt}</label>
          </div>
        ))}
        
        <button type="submit" className="w-full mt-8 py-3 bg-white text-primary-dark uppercase tracking-widest font-bold hover:bg-gray-100 transition-colors">
          Gửi xác nhận
        </button>
      </form>
    </div>
  );
};

export default RSVP;
