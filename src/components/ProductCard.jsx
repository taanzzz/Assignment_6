import React from 'react';

const ProductCard = ({ product, onAddToCart, isAdded }) => {
  const { name, description, price, period, tag, features, icon } = product;
  const primaryGradient = 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)';

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200 transition-all hover:scale-[1.02] hover:shadow-2xl rounded-[2.5rem] overflow-hidden group">
      <div className="card-body p-7 md:p-8 gap-5">
        <div className="flex justify-between items-start">
          <div className="w-14 h-14 bg-base-200/50 rounded-2xl flex items-center justify-center p-3 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity" style={{ background: primaryGradient }}></div>
            <img src={new URL(`../assets/${icon}`, import.meta.url).href} alt={name} className="w-full h-full object-contain relative z-10 hover:scale-110 transition-transform" />
          </div>
          <div className="badge border-none text-white font-bold px-4 py-3 h-auto rounded-full shadow-md text-xs uppercase" style={{ background: primaryGradient }}>{tag}</div>
        </div>

        <div>
           <h2 className="card-title text-xl md:text-2xl font-black mb-2 tracking-tight transition-colors group-hover:text-primary">{name}</h2>
           <p className="text-sm md:text-base text-base-content/40 leading-relaxed h-[4.5rem] line-clamp-3 font-medium">{description}</p>
        </div>

        <div className="flex items-baseline gap-1 py-1">
          <span className="text-3xl font-black text-gradient-primary tracking-tighter">${price}</span>
          <span className="text-xs font-bold text-base-content/30 tracking-widest uppercase">/ {period}</span>
        </div>

        <div className="divider my-0 opacity-10"></div>

        <ul className="space-y-3 flex-1">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm font-bold text-base-content/70 leading-tight">
              <div className="w-5 h-5 rounded-md flex items-center justify-center text-white p-0.5 shrink-0 mt-0.5" style={{ background: primaryGradient }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              {feature}
            </li>
          ))}
        </ul>

        <div className="card-actions mt-4">
          <button
            className={`btn border-none w-full rounded-2xl text-lg font-black h-auto py-5 shadow-lg active:scale-95 transition-all
                       ${isAdded ? 'bg-success text-white' : 'text-white'}`}
            style={!isAdded ? { background: primaryGradient } : {}}
            onClick={() => onAddToCart(product)}
          >
            {isAdded ? (
                <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                    </svg>
                    Added to Cart
                </div>
            ) : 'Buy Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
