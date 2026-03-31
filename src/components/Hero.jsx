import React from 'react';
import heroImg from '../assets/6224296172378066218_120.jpg';

const Hero = ({ onExploreClick }) => {
  const primaryGradient = 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)';

  return (
    <div className="hero min-h-[80vh] bg-base-100 flex items-center overflow-visible">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 py-12 md:py-20">
          <div className="flex-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-6">
              <div className="badge border-none text-white h-9 px-5 font-bold text-xs flex items-center gap-3 rounded-full shadow-md" 
                   style={{ background: primaryGradient }}>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                </span>
                New: AI-Powered Tools Available
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] tracking-tighter mb-8">
              Supercharge Your <span className="italic text-gradient-primary">Digital Workflow</span>
            </h1>
            
            <p className="text-lg text-base-content/50 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 font-bold">
              Access premium AI tools, design assets, templates, and productivity software—all in one place. Start creating faster today.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <button 
                className="btn border-none text-white btn-md md:btn-lg rounded-full px-8 md:px-10 h-14 shadow-lg shadow-primary/10 font-bold text-base transition-all active:scale-95" 
                style={{ background: primaryGradient }}
                onClick={onExploreClick}
              >
                Explore Products
              </button>
              <button className="btn btn-outline border-2 border-primary text-primary btn-md md:btn-lg rounded-full px-8 h-14 font-bold group hover:bg-primary/5">
                <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 group-hover:scale-110 transition-all text-white shadow-md shadow-primary/10" 
                     style={{ background: primaryGradient }}>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                Watch Demo
              </button>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-2xl relative">
            <div className="absolute -inset-4 opacity-5 rounded-[3rem] blur-3xl -z-10 rotate-3" style={{ background: primaryGradient }}></div>
            <img src={heroImg} className="w-full rounded-[2.5rem] shadow-2xl transition-transform hover:rotate-1 duration-500 border-4 border-base-100" alt="Hero" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
