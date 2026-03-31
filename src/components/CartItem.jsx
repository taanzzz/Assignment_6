import React from 'react';

const CartItem = ({ item, onRemove }) => {
  const { id, name, price, icon } = item;

  return (
    <div className="flex items-center justify-between p-5 bg-base-100 rounded-3xl shadow-sm border border-base-200 transition-all hover:shadow-lg mb-4 group overflow-hidden">
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 bg-base-200/50 rounded-2xl flex items-center justify-center p-3 shrink-0 relative">
          <img src={new URL(`../assets/${icon}`, import.meta.url).href} alt={name} className="w-full h-full object-contain relative z-10 scale-110 active:scale-125 transition-transform" />
        </div>
        <div>
          <h3 className="text-2xl font-black tracking-tight mb-1">{name}</h3>
          <p className="text-3xl font-black text-gradient-primary tracking-tighter">${price}</p>
        </div>
      </div>
      <button 
        className="btn btn-ghost text-error hover:bg-error/10 font-black h-12 rounded-xl transition-all"
        onClick={() => onRemove(id)}
      >
        Remove
      </button>
    </div>
  );
};

export default CartItem;
