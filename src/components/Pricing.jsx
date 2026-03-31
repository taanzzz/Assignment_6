import React from 'react';

const Pricing = () => {
  const primaryGradient = 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)';

  const plans = [
    {
      name: "Starter",
      description: "Perfect for getting started",
      price: 0,
      features: ["Access to 10 free tools", "Basic templates", "Community support", "1 project per month"],
      buttonText: "Get Started Free",
      isPopular: false
    },
    {
      name: "Pro",
      description: "Best for professionals",
      price: 29,
      features: ["Access to all premium tools", "Unlimited templates", "Priority support", "Unlimited projects", "Cloud sync", "Advanced analytics"],
      buttonText: "Start Pro Trial",
      isPopular: true
    },
    {
      name: "Enterprise",
      description: "For teams and businesses",
      price: 99,
      features: ["Everything in Pro", "Team collaboration", "Custom integrations", "Dedicated support", "SLA guarantee", "Custom branding"],
      buttonText: "Contact Sales",
      isPopular: false
    }
  ];

  return (
    <div className="py-32 px-4 md:px-8">
      <div className="text-center mb-24 px-4">
        <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">Simple, Transparent Pricing</h2>
        <p className="text-xl md:text-2xl text-base-content/40 max-w-3xl mx-auto font-bold mb-4">Choose the plan that fits your needs. Upgrade or downgrade anytime.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {plans.map((plan, idx) => (
          <div 
            key={idx} 
            className={`card shadow-2xl relative rounded-[3rem] transition-transform hover:-translate-y-4 duration-500 overflow-hidden ${plan.isPopular ? 'text-white scale-110 z-10' : 'bg-base-100 border border-base-200'}`}
            style={plan.isPopular ? { background: primaryGradient } : {}}
          >
            {plan.isPopular && (
              <div className="badge border-none text-primary font-black absolute top-6 right-8 px-5 py-4 h-auto rounded-full bg-white shadow-xl z-20 uppercase tracking-widest text-xs">Most Popular</div>
            )}
            <div className="card-body p-10 md:p-12 h-full flex flex-col">
              <h3 className="text-3xl font-black mb-2 tracking-tight">{plan.name}</h3>
              <p className={`mb-8 text-lg font-bold ${plan.isPopular ? 'opacity-80' : 'text-base-content/40'}`}>{plan.description}</p>
              
              <div className="text-6xl font-black flex items-baseline gap-2 mb-10 tracking-tighter">
                <span className={plan.isPopular ? 'text-white' : 'text-gradient-primary'}>${plan.price}</span>
                <span className={`text-xl font-bold opacity-40 uppercase tracking-wider ${plan.isPopular ? 'text-white/60' : 'text-base-content/40'}`}>/ Mo</span>
              </div>

              <div className={`divider opacity-10 mb-8 ${plan.isPopular ? 'border-white/20' : ''}`}></div>

              <ul className="space-y-5 mb-12 flex-1">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-4 text-lg font-bold">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center p-1 shrink-0 shadow-md ${plan.isPopular ? 'bg-white text-primary' : 'text-white'}`}
                         style={!plan.isPopular ? { background: primaryGradient } : {}}>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className={plan.isPopular ? 'text-white/90' : 'text-base-content/80'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="card-actions mt-auto">
                <button className={`btn w-full rounded-[2rem] h-auto py-6 text-xl font-black border-none shadow-2xl transition-all active:scale-95 ${plan.isPopular ? 'bg-white text-primary hover:bg-neutral-100 shadow-white/10' : 'text-white shadow-primary/20'}`}
                        style={!plan.isPopular ? { background: primaryGradient } : {}}>
                  {plan.buttonText}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
