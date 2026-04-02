import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Phone } from 'lucide-react';

const ButterflySVG = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path d="M50 50 C 60 20, 90 20, 95 40 C 95 60, 60 70, 50 60 C 40 70, 5 60, 5 40 C 5 20, 40 20, 50 50 Z" />
    <path d="M50 50 C 60 80, 80 90, 85 80 C 90 70, 70 60, 50 60 C 30 60, 10 70, 15 80 C 20 90, 40 80, 50 50 Z" opacity="0.8" />
  </svg>
);

const RingsSVG = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="40" cy="50" r="20" />
    <circle cx="60" cy="50" r="20" />
    <path d="M45 40 A 5 5 0 0 1 55 40" strokeWidth="2" />
  </svg>
);

const InvitationLayout = ({ 
  title = "WE GOT Married",
  date = "28.02.2026",
  groom = "Trung Đức",
  bride = "Ngọc Thảo",
  guestName = "Bạn Trang và anh Nam",
  time = "16:00, Thứ Sáu",
  venue = "NHÀ HÀNG TRỐNG ĐỒNG",
  address = "Số 9 - ngách 2, ngõ 33 đường Hùng Vương, Phường Vĩnh Yên, Tỉnh Phú Thọ",
  lunarDate = "(Tức ngày 9 tháng 10 âm lịch)",
  sideTitle = "Thiệp Mời Cưới Của Chúng Mình",
  sideInvite = "Trân trọng kính mời"
}) => {
  return (
    <div className="bg-[#fefcf9] min-h-screen text-[#4a5d3f] font-serif overflow-hidden max-w-md mx-auto shadow-2xl relative">
      {/* Top Bar */}
      <div className="bg-[#6F7B52] py-4 px-10 flex justify-between text-white text-[9px] tracking-[0.4em] font-montserrat uppercase">
        <span>YOU ARE</span>
        <span>THE LOVE OF</span>
        <span>MY LIFE</span>
      </div>

      {/* Hero Title Section */}
      <section className="pt-16 pb-8 text-center px-8 relative">
        <div className="relative inline-block w-full">
          {/* "WE" small top left */}
          <span className="absolute left-[20%] top-2 text-xl font-cormorant font-medium tracking-widest text-[#6F7B52]">WE</span>
          
          {/* Main "GOT" */}
          <h1 className="text-7xl font-serif font-black tracking-tight leading-none text-[#6F7B52] my-4">GOT</h1>
          
          {/* Italic text top right */}
          <span className="absolute right-[5%] top-2 text-[10px] italic font-pinyon text-[#6F7B52] w-32 leading-tight">
            It's been a long time see you at the wedding!
          </span>

          {/* "Married" overlapping script */}
          <span className="block text-7xl font-script text-[#6F7B52] -mt-10 transform -rotate-6">Married</span>
          
          {/* Date underneath */}
          <span className="block text-[11px] font-montserrat tracking-[0.4em] mt-2 text-[#6F7B52] border-t border-[#6F7B52]/10 pt-4 flex justify-center">28.02.2026</span>
        </div>
      </section>

      {/* 3-Column Image Grid */}
      <section className="px-6 h-[460px] flex items-center justify-center gap-3">
        <div className="flex-1 h-[75%] bg-gray-100 shadow-lg relative overflow-hidden group">
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase font-montserrat tracking-widest text-gray-300">PHOTO 1</div>
        </div>
        <div className="flex-[1.2] h-[95%] bg-gray-100 shadow-2xl relative overflow-hidden border-[6px] border-white z-10 -mb-4">
          <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase font-montserrat tracking-widest text-gray-300 italic">MAIN PHOTO</div>
        </div>
        <div className="flex-1 h-[75%] bg-gray-100 shadow-lg relative overflow-hidden group">
          <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] uppercase font-montserrat tracking-widest text-gray-300">PHOTO 3</div>
        </div>
      </section>

      {/* Groom & Bride Names Section */}
      <section className="py-16 text-center px-10">
        <div className="mb-12">
          <div className="h-[2px] bg-[#6F7B52]/10 w-full mb-1"></div>
          <div className="flex items-center justify-center gap-6 py-2 text-[11px] tracking-[0.5em] font-montserrat text-[#6F7B52] uppercase">
            <span>GROOM</span>
            <Heart size={14} className="fill-[#6F7B52] text-[#6F7B52]" />
            <span>BRIDE</span>
          </div>
          <div className="h-[2px] bg-[#6F7B52]/10 w-full mt-1"></div>
        </div>

        <div className="relative h-48 flex items-center justify-center">
          {/* Two Butterflies */}
          <div className="absolute top-0 right-[15%] text-[#6F7B52]/60 animate-bounce">
            <ButterflySVG className="w-10 h-10" />
          </div>
          <div className="absolute top-8 right-[5%] text-[#6F7B52]/30 scale-75 rotate-12">
            <ButterflySVG className="w-10 h-10" />
          </div>

          <div className="relative">
            <h3 className="text-6xl font-script leading-tight -translate-x-8">{groom}</h3>
            <h3 className="text-6xl font-script leading-tight translate-x-12 mt-2">{bride}</h3>
          </div>
        </div>
      </section>

      {/* Main Olive Infomation Section */}
      <section className="px-1 w-full mt-12 group">
        <div className="bg-[#6F7B52] text-white pt-20 pb-40 relative rounded-b-[50%] md:rounded-b-[50%] shadow-[inset_0_4px_24px_rgba(0,0,0,0.15)] flex flex-col items-center">
          
          <div className="text-center mb-16 space-y-2">
            <h4 className="text-4xl font-serif tracking-[0.3em] font-light opacity-80">WEDDING</h4>
            <p className="font-pinyon text-3xl opacity-60 italic tracking-[0.1em]">Fall in Love Wedding</p>
          </div>

          {/* Envelope Mockup with photos */}
          <div className="relative h-64 w-full flex justify-center items-center mb-16 px-10">
            {/* The Envelope behind */}
            <div className="absolute w-[80%] aspect-[3/2] bg-[#E2D5BA] shadow-2xl relative z-0 origin-bottom flex items-center justify-center overflow-hidden">
               <div className="absolute inset-0 bg-white/10 [clip-path:polygon(0%_0%,100%_0%,50%_40%)]"></div>
               <div className="text-black/10 text-[8px] font-montserrat uppercase font-bold tracking-widest text-center px-4">Envelope Behind Photo Mockup</div>
            </div>

            {/* Overlapping small photos */}
            <div className="absolute left-[15%] top-1/2 -translate-y-1/2 -rotate-12 w-40 aspect-[4/3] bg-white p-2 shadow-xl z-10 border border-black/5 transform hover:rotate-0 transition-transform">
               <div className="w-full h-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-400 font-montserrat uppercase tracking-tight">Image 1</div>
            </div>
            <div className="absolute right-[10%] top-1/2 -translate-y-[40%] rotate-6 w-44 aspect-[3/4] bg-white p-2 shadow-2xl z-20 border border-black/5 transform hover:rotate-0 transition-transform">
               <div className="w-full h-full bg-gray-200 flex items-center justify-center text-[10px] text-gray-400 font-montserrat uppercase tracking-tight">Image 2</div>
            </div>
          </div>

          {/* Invitation Details */}
          <div className="text-center space-y-6 w-full px-12">
            <div className="space-y-4">
              <p className="text-[10px] font-montserrat tracking-[0.4em] font-bold opacity-80 uppercase">{sideTitle}</p>
              <p className="font-pinyon text-xl opacity-60 italic">{sideInvite}</p>
              <div className="relative py-4">
                <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-white/10"></div>
                <div className="relative bg-[#6F7B52] inline-block px-8 text-2xl font-writing tracking-widest">{guestName}</div>
              </div>
              <div className="flex justify-center items-center gap-4 text-[#E2D5BA]/40 opacity-40">
                <div className="h-px w-12 bg-current"></div>
                <div className="w-1.5 h-1.5 bg-current rotate-45"></div>
                <div className="h-px w-12 bg-current"></div>
              </div>
            </div>

            <div className="pt-10 space-y-12">
               <div className="space-y-3">
                  <p className="text-[10px] font-montserrat tracking-[0.4em] opacity-60 uppercase leading-relaxed">
                    ĐẾN DỰ BUỔI TIỆC CHUNG VUI VỚI<br/>GIA ĐÌNH CHÚNG TÔI VÀO LÚC
                  </p>
                  <p className="text-xl font-serif font-bold tracking-[0.2em]">{time}</p>
               </div>

               <div className="border-y border-white/10 py-10 flex items-center justify-center gap-12 text-6xl font-serif font-light tracking-tighter">
                  <div className="flex flex-col items-center">
                    <span>{date.split('.')[0]}</span>
                  </div>
                  <div className="w-px h-16 bg-white/10"></div>
                  <div className="flex flex-col items-center">
                    <span>{date.split('.')[1]}</span>
                  </div>
                  <div className="w-px h-16 bg-white/10"></div>
                  <div className="flex flex-col items-center">
                    <span>{date.split('.')[2].slice(-2)}</span>
                  </div>
               </div>

               <p className="text-[10px] font-serif italic opacity-50 tracking-widest">{lunarDate}</p>

               <div className="pt-6 relative">
                 <div className="mb-6 opacity-40 uppercase text-[9px] tracking-[0.3em] font-montserrat italic">Tại</div>
                 <button className="bg-[#E2D5BA] text-[#6F7B52] px-14 py-4 uppercase tracking-[0.3em] font-montserrat font-bold text-[10px] shadow-[0_10px_30px_rgba(0,0,0,0.15)] rounded-sm">
                   {venue}
                 </button>
               </div>

               <p className="text-[11px] leading-6 opacity-80 font-serif italic tracking-wide px-8 uppercase">
                 {address}
               </p>

               <div className="flex justify-center pt-8">
                  <RingsSVG className="w-20 h-20 text-white/30" />
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map and Call Section */}
      <section className="bg-white px-2 pt-2 pb-2 mt-[-60px] relative z-20">
         <div className="bg-[#6F7B52] text-white overflow-hidden flex flex-col md:flex-row h-auto md:h-64 shadow-2xl">
            {/* Left with buttons */}
            <div className="flex-1 p-8 flex flex-col justify-center gap-8">
               <p className="text-[10px] uppercase tracking-[0.5em] opacity-60 font-bold">Địa điểm tổ chức</p>
               <div className="space-y-3">
                 <button className="w-full flex items-center justify-center gap-3 border border-white/20 py-4 text-[10px] uppercase tracking-widest font-montserrat hover:bg-white hover:text-[#6F7B52] transition-colors">
                   <Phone size={12} /> Gọi ngay chú rể
                 </button>
                 <button className="w-full flex items-center justify-center gap-3 border border-white/20 py-4 text-[10px] uppercase tracking-widest font-montserrat hover:bg-white hover:text-[#6F7B52] transition-colors">
                   <Phone size={12} /> Gọi ngay cô dâu
                 </button>
               </div>
            </div>
            {/* Right Map overlapping high */}
            <div className="md:w-1/2 p-2 relative -mt-32 md:-mt-40 md:-mr-4">
               <div className="w-full h-64 md:h-80 bg-white shadow-2xl relative p-1 border border-black/5">
                 <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center gap-4">
                    <MapPin size={32} className="text-gray-300" />
                    <p className="text-[8px] font-montserrat uppercase tracking-[0.4em] text-gray-400">Map Static Placeholder</p>
                 </div>
               </div>
            </div>
         </div>
      </section>
      
      {/* Small extra padding at bottom */}
      <div className="h-10 bg-white"></div>
    </div>
  );
};

export default InvitationLayout;
