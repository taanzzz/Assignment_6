import React from 'react';

const GetStarted = () => {
  const primaryGradient = 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)';

  const steps = [
    {
      id: '01',
      title: 'Create Account',
      description: 'Sign up for free in seconds. No credit card required to get started.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      )
    },
    {
      id: '02',
      title: 'Choose Products',
      description: 'Browse our catalog and select the tools that fit your needs.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14v10m0-10L4 7m8 4L4 17M4 7v10l8 4" />
        </svg>
      )
    },
    {
      id: '03',
      title: 'Start Creating',
      description: 'Download and start using your premium tools immediately.',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ];

  return (
    <div className="py-24 bg-base-200/20 px-4 md:px-8 mt-20 rounded-t-[5rem] lg:rounded-t-[10rem]">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Get Started In 3 Steps</h2>
        <p className="text-xl text-base-content/50 max-w-2xl mx-auto font-bold">Start using premium digital tools in minutes, not hours.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {steps.map((step) => (
          <div key={step.id} className="card bg-base-100 shadow-2xl relative overflow-visible transition-all hover:scale-105 duration-300 rounded-[3rem]">
            <div className="badge border-none text-white absolute -top-4 right-8 h-12 w-12 rounded-2xl font-black text-xl shadow-xl" 
                 style={{ background: primaryGradient }}>
                {step.id}
            </div>
            <div className="card-body items-center text-center py-16 px-10">
              <div className="p-8 rounded-[2.5rem] mb-8 shadow-2xl shadow-primary/30 rotate-3 hover:rotate-0 transition-transform" 
                   style={{ background: primaryGradient }}>
                {step.icon}
              </div>
              <h3 className="card-title text-3xl font-black mb-4 tracking-tight">{step.title}</h3>
              <p className="text-lg text-base-content/60 font-medium leading-relaxed">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GetStarted;
