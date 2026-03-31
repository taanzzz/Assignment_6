import React, { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import ProductCard from './components/ProductCard';
import CartItem from './components/CartItem';
import GetStarted from './components/GetStarted';
import Pricing from './components/Pricing';
import Footer from './components/Footer';


import productsData from './data/products.json';

const App = () => {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState('products');
  const primaryGradient = 'linear-gradient(89.15deg, #4F39F6 -30.76%, #9514FA 99.27%)';

  const addToCart = (product) => {
    const alreadyInCart = cart.find((item) => item.id === product.id);
    if (alreadyInCart) {
      toast.info(`${product.name} is already in your cart!`, {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }
    setCart([...cart, product]);
    toast.success(`${product.name} added to cart!`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  const removeFromCart = (id) => {
    const product = cart.find(item => item.id === id);
    setCart(cart.filter((item) => item.id !== id));
    toast.error(`${product?.name || 'Product'} removed from cart.`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.warning("Your cart is empty!", {
        position: "top-center",
        autoClose: 2000,
      });
      return;
    }
    setCart([]);
    toast.success("Checkout successful! Thank you for your purchase.", {
      position: "top-center",
      autoClose: 3000,
    });
    setView('products');
  };

  const totalCartPrice = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-base-100 font-sans text-base-content antialiased overflow-x-hidden">
      <Navbar
        cartCount={cart.length}
        onCartClick={() => setView('cart')}
        onViewProducts={() => setView('products')}
      />

      <main>
        <Hero onExploreClick={() => {
          document.getElementById('main-content').scrollIntoView({ behavior: 'smooth' });
          setView('products');
        }} />

        <Stats />

        <section id="main-content" className="py-16 md:py-20 max-w-7xl mx-auto min-h-[600px] px-4 md:px-8">
          <div className="text-center mb-16 px-4">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 tracking-tighter">Premium Digital Tools</h2>
            <p className="text-base md:text-xl text-base-content/40 max-w-2xl mx-auto mb-12 font-bold leading-relaxed">
              Choose from our curated collection of premium digital products designed to boost your productivity and creativity.
            </p>

            <div className="inline-flex bg-base-200/50 p-2 rounded-[2rem] shadow-inner border border-base-200 backdrop-blur-sm">
              <button
                onClick={() => setView('products')}
                className={`btn btn-md md:btn-lg border-none px-8 md:px-12 rounded-2xl transition-all duration-500 whitespace-nowrap h-auto py-3 md:py-4 text-base md:text-lg font-black shadow-2xl tracking-tight
                           ${view === 'products' ? 'text-white shadow-primary/20 scale-105' : 'btn-ghost text-base-content/30 hover:bg-base-300'}`}
                style={view === 'products' ? { background: primaryGradient } : {}}
              >
                Products
              </button>
              <button
                onClick={() => setView('cart')}
                className={`btn btn-md md:btn-lg border-none px-8 md:px-12 rounded-2xl transition-all duration-500 whitespace-nowrap h-auto py-3 md:py-4 text-base md:text-lg font-black shadow-2xl tracking-tight
                           ${view === 'cart' ? 'text-white shadow-primary/20 scale-105' : 'btn-ghost text-base-content/30 hover:bg-base-300'}`}
                style={view === 'cart' ? { background: primaryGradient } : {}}
              >
                Cart <span className="ml-1 opacity-70 font-bold text-sm">({cart.length})</span>
              </button>
            </div>
          </div>

          {view === 'products' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
              {productsData.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={addToCart}
                  isAdded={cart.some(item => item.id === product.id)}
                />
              ))}
            </div>
          ) : (
            <div className="max-w-4xl mx-auto bg-base-100 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.15)] border border-base-200 p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2.5 h-full opacity-30" style={{ background: primaryGradient }}></div>
              <h3 className="text-2xl md:text-3xl font-black mb-10 flex items-center gap-4 tracking-tighter">
                Your Selection
                <span className="badge border-none text-white h-8 w-8 rounded-xl font-black text-lg shadow-xl p-0" style={{ background: primaryGradient }}>{cart.length}</span>
              </h3>

              {cart.length === 0 ? (
                <div className="text-center py-20 bg-base-200/20 rounded-[2.5rem] border-2 border-dashed border-base-300">
                  <div className="bg-base-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl border border-base-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 opacity-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                  </div>
                  <h4 className="text-2xl font-black opacity-20 mb-2 tracking-tight text-gradient-primary">Cart is empty</h4>
                  <p className="text-base md:text-lg text-base-content/40 mb-10 max-w-xs mx-auto font-bold leading-relaxed">It looks like you haven't added any products yet. Browse our selection.</p>
                  <button onClick={() => setView('products')} className="btn border-none text-white rounded-full px-10 h-auto py-4 text-lg font-black shadow-xl shadow-primary/30 min-w-[200px]" style={{ background: primaryGradient }}>Explore Store</button>
                </div>
              ) : (
                <div className="space-y-5">
                  {cart.map((item, idx) => (
                    <CartItem
                      key={`${item.id}-${idx}`}
                      item={item}
                      onRemove={removeFromCart}
                    />
                  ))}

                  <div className="divider my-12 opacity-5"></div>

                  <div className="flex flex-col gap-8">
                    <div className="flex justify-between items-center px-4">
                      <span className="text-lg md:text-xl opacity-40 font-black tracking-widest uppercase">Order Total</span>
                      <span className="text-4xl md:text-5xl font-black text-gradient-primary tracking-tighter">${totalCartPrice}</span>
                    </div>
                    <button
                      className="btn border-none text-white rounded-full w-full h-auto py-6 text-xl font-black shadow-[0_20px_50px_-10px_rgba(79,57,246,0.2)] transition-all hover:scale-[1.01] active:scale-95"
                      style={{ background: primaryGradient }}
                      onClick={handleCheckout}
                    >
                      Complete Checkout
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <GetStarted />

        <Pricing />

        <div className="w-full text-white py-24 text-center px-4 mt-16 relative overflow-hidden"
          style={{ background: primaryGradient }}>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-[100px] -ml-48 -mb-48 pointer-events-none"></div>

          <div className="container mx-auto px-4 md:px-8 relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight max-w-4xl mx-auto tracking-tighter">Ready To Transform Your Workflow?</h2>
            <p className="text-lg md:text-xl opacity-80 max-w-2xl mx-auto mb-14 leading-relaxed font-bold">
              Join thousands of professionals who are already using DigiTools to work smarter.
              <span className="block mt-3 opacity-50 text-lg">Start your free trial today. No credit card required.</span>
            </p>
            <div className="flex flex-wrap gap-6 justify-center">
              <button className="btn bg-white text-primary hover:bg-neutral-100 border-none rounded-full px-12 h-auto py-5 text-xl font-black shadow-2xl transition-transform active:scale-95">Explore Products</button>
              <button className="btn btn-outline border-2 border-white text-white hover:bg-white hover:text-primary rounded-full px-10 h-auto py-5 text-xl font-black transition-all">View Pricing</button>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      <ToastContainer hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover theme="colored" />
    </div>
  );
};

export default App;
