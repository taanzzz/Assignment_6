import React from 'react';

const Stats = () => {
  return (
    <div className="w-full text-white py-12 md:py-16" style={{ background: 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)' }}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 text-center items-center">
          <div className="flex flex-col items-center justify-center md:border-r border-white/20 px-4">
            <h2 className="text-4xl md:text-5xl font-black mb-1 opacity-100 tracking-tighter">50K+</h2>
            <p className="text-base md:text-lg opacity-70 font-bold uppercase tracking-widest">Active Users</p>
          </div>
          <div className="flex flex-col items-center justify-center md:border-r border-white/20 px-4">
            <h2 className="text-4xl md:text-5xl font-black mb-1 opacity-100 tracking-tighter">200+</h2>
            <p className="text-base md:text-lg opacity-70 font-bold uppercase tracking-widest">Premium Tools</p>
          </div>
          <div className="flex flex-col items-center justify-center px-4">
            <h2 className="text-4xl md:text-5xl font-black mb-1 opacity-100 tracking-tighter">4.9</h2>
            <p className="text-base md:text-lg opacity-70 font-bold uppercase tracking-widest">Rating</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
