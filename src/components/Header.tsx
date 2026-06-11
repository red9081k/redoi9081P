import { ShoppingBag, Sparkles, Compass, HelpCircle, Heart, Menu, X, Landmark } from 'lucide-react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  cartCount: number;
  openCart: () => void;
  openQuiz: () => void;
  wishlistCount: number;
  openWishlist: () => void;
}

export default function Header({
  language,
  setLanguage,
  cartCount,
  openCart,
  openQuiz,
  wishlistCount,
  openWishlist
}: HeaderProps) {
  const isAr = language === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-zinc-900/95 backdrop-blur-md border-b border-amber-500/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Language Toggle & Scent Quiz button */}
          <div className="flex items-center space-x-2 md:space-x-4">
            <button
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-amber-500/20 text-amber-200 text-xs font-medium hover:bg-amber-500/10 transition-all cursor-pointer"
              id="lang-toggle-btn"
            >
              <span className="text-sm font-semibold">🌐</span>
              <span>{isAr ? 'English' : 'العربية'}</span>
            </button>

            <button
              onClick={openQuiz}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-teal-500/20 text-amber-300 text-xs font-semibold hover:from-amber-500/30 hover:to-teal-500/30 transition-all border border-amber-500/20 cursor-pointer"
              id="header-quiz-btn"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span>{isAr ? 'مستشار العطور الذكي' : 'Scent Advisor Quiz'}</span>
            </button>
          </div>

          {/* Center: Brand Name with Authentic Moroccan Calligraphic Vibe */}
          <div className="flex flex-col items-center select-none text-center">
            <a href="#" className="group flex flex-col items-center">
              <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-amber-300 group-hover:scale-[1.02] transition-transform">
                {isAr ? 'قَصْرُ الْعُطُورِ الْمَغْرِبِيَّةِ' : 'L’ELIXIR SULTAN'}
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-teal-400 font-medium">
                {isAr ? 'AL-ALAMI PERFUMERY' : 'Moroccan Perfumes Palace'}
              </span>
            </a>
          </div>

          {/* Right: Wishlist & Cart & Traditional Motif decoration */}
          <div className="flex items-center space-x-3 md:space-x-4">
            
            {/* Scent Explorer Mobile link */}
            <button 
              onClick={openQuiz}
              className="md:hidden p-2 rounded-full hover:bg-zinc-800 text-amber-300 transition-colors"
              title={isAr ? 'مستشار العطور' : 'Scent Quiz'}
            >
              <Sparkles className="w-5 h-5" />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={openWishlist}
              className="relative p-2 rounded-full hover:bg-zinc-800 text-zinc-300 hover:text-red-400 transition-colors cursor-pointer"
              title={isAr ? 'المفضلة' : 'My Wishlist'}
              id="wishlist-toggle-btn"
            >
              <Heart className={`w-5.5 h-5.5 ${wishlistCount > 0 ? 'fill-red-500 text-red-500' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center animate-bounce">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              onClick={openCart}
              className="relative p-2 rounded-full bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 transition-colors border border-amber-500/20 cursor-pointer"
              title={isAr ? 'حقيبة التسوق' : 'Shopping Cart'}
              id="cart-toggle-btn"
            >
              <ShoppingBag className="w-5.5 h-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-teal-500 text-black font-extrabold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border border-zinc-900 shadow-md">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
      
      {/* Small design banner */}
      <div className="h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-60"></div>
    </header>
  );
}
