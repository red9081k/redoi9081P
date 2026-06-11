import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  HelpCircle, 
  Heart, 
  Flame, 
  BadgeCheck, 
  Compass, 
  ShoppingBag, 
  TrendingUp, 
  Instagram, 
  Volume2, 
  Headphones, 
  ChevronRight, 
  CheckCircle,
  Menu,
  X,
  MapPin,
  MessageCircle
} from 'lucide-react';
import { Language, Perfume, PerfumeCategory, CartItem } from './types';
import { PERFUMES } from './data/perfumes';

import Header from './components/Header';
import Hero from './components/Hero';
import HeritageExplorer from './components/HeritageExplorer';
import ScentQuiz from './components/ScentQuiz';
import PerfumeCard from './components/PerfumeCard';
import PerfumeDetailModal from './components/PerfumeDetailModal';
import ReviewsSection from './components/ReviewsSection';
import ContactSection from './components/ContactSection';
import CartDrawer from './components/CartDrawer';

export default function App() {
  const [language, setLanguage] = useState<Language>('ar');
  const [selectedCategory, setSelectedCategory] = useState<PerfumeCategory | 'all' | 'wishlist'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Perfume[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  const isAr = language === 'ar';

  // Keep alert message short and fade out
  useEffect(() => {
    if (alertMessage) {
      const timer = setTimeout(() => {
        setAlertMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [alertMessage]);

  // Set document body language metadata for screen readers & browser fonts
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [language]);

  // Scrolling helpers
  const scrollToCatalog = () => {
    document.getElementById('perfumes-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToQuiz = () => {
    document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Add Item to cart
  const handleAddToCart = (perfume: Perfume, size: 50 | 100, customEngrav?: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.perfume.id === perfume.id && item.selectedSize === size && item.customEngraving === customEngrav
    );

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      setCart([...cart, { perfume, selectedSize: size, quantity: 1, customEngraving: customEngrav }]);
    }

    setAlertMessage(
      isAr 
        ? `✓ تم إضافة عطر "${perfume.nameAr}" (${size}مل) إلى حقيبة الشراء الخاصة بك!` 
        : `✓ Added "${perfume.nameEn}" (${size}ml) to your shopping basket!`
    );
  };

  // Remove Item from cart
  const handleRemoveFromCart = (idx: number) => {
    const item = cart[idx];
    const updated = cart.filter((_, i) => i !== idx);
    setCart(updated);
    
    setAlertMessage(
      isAr 
        ? `✗ تم إزالة العطر من حقيبة الشراء.` 
        : `✗ Removed item from your shopping bag.`
    );
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (idx: number, newQty: number) => {
    if (newQty < 1) return;
    const updated = [...cart];
    updated[idx].quantity = newQty;
    setCart(updated);
  };

  // Toggle wishlist
  const handleToggleWishlist = (perfume: Perfume) => {
    const exists = wishlist.some((p) => p.id === perfume.id);
    if (exists) {
      setWishlist(wishlist.filter((p) => p.id !== perfume.id));
      setAlertMessage(
        isAr 
          ? `تمت إزالة العطر من المفضلة` 
          : `Removed fragrance from wishlist`
      );
    } else {
      setWishlist([...wishlist, perfume]);
      setAlertMessage(
        isAr 
          ? `❤ تم حفظ عطر "${perfume.nameAr}" في قائمتك المفضلة` 
          : `❤ Saved "${perfume.nameEn}" to your wishlist`
      );
    }
  };

  // Popular Moroccan search trigger helpers
  const handleQuickTagSearch = (tag: string) => {
    setSearchQuery(tag);
    scrollToCatalog();
  };

  // Filter Catalog Products
  const filteredPerfumes = PERFUMES.filter((perfume) => {
    // Category match
    let matchesCategory = true;
    if (selectedCategory === 'wishlist') {
      matchesCategory = wishlist.some((p) => p.id === perfume.id);
    } else if (selectedCategory !== 'all') {
      matchesCategory = perfume.category === selectedCategory;
    }

    // Search query match (search name, tag, or ingredients)
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = query === '' || 
      perfume.nameAr.toLowerCase().includes(query) ||
      perfume.nameEn.toLowerCase().includes(query) ||
      perfume.taglineAr.toLowerCase().includes(query) ||
      perfume.taglineEn.toLowerCase().includes(query) ||
      perfume.topNotesAr.some(n => n.toLowerCase().includes(query)) ||
      perfume.topNotesEn.some(n => n.toLowerCase().includes(query)) ||
      perfume.heartNotesAr.some(n => n.toLowerCase().includes(query)) ||
      perfume.heartNotesEn.some(n => n.toLowerCase().includes(query)) ||
      perfume.baseNotesAr.some(n => n.toLowerCase().includes(query)) ||
      perfume.baseNotesEn.some(n => n.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const featuredPerfume = PERFUMES.find(p => p.featured) || PERFUMES[0];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Dynamic Action Top Bar / Alert */}
      <AnimatePresence>
        {alertMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-5 left-4 right-4 md:left-auto md:right-5 z-50 p-4.5 bg-zinc-900 border border-amber-500 text-amber-300 text-xs sm:text-sm font-bold rounded-2xl shadow-2xl flex items-center gap-3.5 max-w-sm ml-auto mr-auto md:mr-0 text-right"
          >
            <CheckCircle className="w-5 h-5 text-amber-500 shrink-0" />
            <span className="flex-1 leading-relaxed">{alertMessage}</span>
            <button onClick={() => setAlertMessage(null)} className="text-zinc-500 hover:text-white px-1">✕</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header */}
      <Header
        language={language}
        setLanguage={setLanguage}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        openCart={() => setIsCartOpen(true)}
        openQuiz={scrollToQuiz}
        wishlistCount={wishlist.length}
        openWishlist={() => setSelectedCategory('wishlist')}
      />

      {/* Panoramic Luxury Hero Section */}
      <Hero
        language={language}
        scrollToCatalog={scrollToCatalog}
        openQuiz={scrollToQuiz}
      />

      {/* Main Fragrance Catalog & Filter Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900" id="perfumes-catalog">
        
        {/* Title */}
        <div className="text-center mb-12">
          <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400 font-bold block mb-1">
            {isAr ? 'روائع عطرية نادرة' : 'Exquisite Olfactory Treasures'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-black text-white">
            {isAr ? 'مجموعة العطور الفاخرة' : 'Bespoke Moroccan Perfume Lines'}
          </h2>
          <div className="w-24 h-[1px] bg-amber-500/30 mx-auto mt-4"></div>
        </div>

        {/* Categories + Wishlist Selector Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-8">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/10'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            {isAr ? 'جميع المعروضات' : 'All Fragrances'}
          </button>
          
          <button
            onClick={() => setSelectedCategory('oud')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              selectedCategory === 'oud'
                ? 'bg-amber-500 text-black border-amber-400 shadow-lg'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            {isAr ? 'العود والأخشاب' : 'Oud & Woods'}
          </button>

          <button
            onClick={() => setSelectedCategory('amber')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              selectedCategory === 'amber'
                ? 'bg-amber-500 text-black border-amber-400 shadow-lg'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            {isAr ? 'العنبر والتوابل' : 'Amber & Spices'}
          </button>

          <button
            onClick={() => setSelectedCategory('rose')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              selectedCategory === 'rose'
                ? 'bg-amber-500 text-black border-amber-400 shadow-lg'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            {isAr ? 'الورد والياسمين' : 'Roses & Florals'}
          </button>

          <button
            onClick={() => setSelectedCategory('citrus')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
              selectedCategory === 'citrus'
                ? 'bg-amber-500 text-black border-amber-400 shadow-lg'
                : 'bg-zinc-900 text-zinc-400 border-zinc-850 hover:text-white'
            }`}
          >
            {isAr ? 'النيرولي والحمضيات' : 'Neroli & Mint'}
          </button>

          <button
            onClick={() => setSelectedCategory('wishlist')}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer border-2 flex items-center gap-1.5 ${
              selectedCategory === 'wishlist'
                ? 'border-red-500 bg-red-500/10 text-red-400 shadow-lg shadow-red-500/5'
                : 'border-zinc-850 hover:border-red-500/40 text-zinc-400 hover:text-red-400 bg-zinc-900/40'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${wishlist.length > 0 ? 'fill-red-500 text-red-500 animate-pulse' : ''}`} />
            <span>{isAr ? `مفضلتي السحرية (${wishlist.length})` : `My Wishlist (${wishlist.length})`}</span>
          </button>
        </div>

        {/* Dynamic Search + Popular Moroccan Traditional Ingredient Keywords */}
        <div className="max-w-xl mx-auto mb-10 text-right">
          <div className="relative">
            <span className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-550">
              <Search className="w-5 h-5 text-amber-500/60" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث عن عطر، مكون (عود، زعفران، ورد، نعناع...) ' : 'Search fragrances, notes (Oud, Jasmine, Mint, Saffron)...'}
              className="w-full bg-zinc-900 border border-zinc-850 rounded-2xl py-3.5 pr-11 pl-4 text-xs sm:text-sm text-right text-white focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 shadow-inner"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 left-4 text-zinc-500 hover:text-white hover:scale-105"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick-click tag cloud for Moroccan specialty ingredients */}
          <div className="flex flex-wrap items-center justify-end gap-1.5 mt-3">
            <span className="text-[10px] text-zinc-550 ml-1.5">{isAr ? 'بحث سريع بمكون مغربي:' : 'Quick raw ingredient tags:'}</span>
            {[
              { ar: 'نعناع', en: 'Mint' },
              { ar: 'زعفران', en: 'Saffron' },
              { ar: 'ورد جوري', en: 'Rose' },
              { ar: 'أرز الأطلس', en: 'Cedarwood' },
              { ar: 'زهر نيرولي', en: 'Neroli' },
              { ar: 'عود', en: 'Oud' },
              { ar: 'الأمبراطوري عنبر', en: 'Amber' }
            ].map((tag) => (
              <button
                key={tag.en}
                onClick={() => handleQuickTagSearch(isAr ? tag.ar : tag.en)}
                className="px-2.5 py-1 rounded-full bg-zinc-950 border border-zinc-900 hover:border-amber-500/20 text-[10px] text-zinc-400 hover:text-amber-300 transition-colors cursor-pointer"
              >
                #{isAr ? tag.ar : tag.en}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid list */}
        {filteredPerfumes.length === 0 ? (
          <div className="text-center py-16 bg-zinc-900/30 border border-zinc-900 rounded-3xl p-8 max-w-xl mx-auto flex flex-col items-center">
            <span className="text-4xl block mb-3 opacity-60">🔮</span>
            <h4 className="text-lg font-serif font-bold text-zinc-300 mb-1">
              {isAr ? 'عذراً، لم نعثر على نتائج مدمجة!' : 'No matching fragrances found'}
            </h4>
            <p className="text-xs text-zinc-550 max-w-xs leading-relaxed">
              {isAr 
                ? 'جرب إعادة كتابة بضع كلمات أخرى كالمسك أو النعناع، أو تفضل بمسح الكلمة لتصفح كافة معروضاتنا.' 
                : 'Try clearing search filters or look for keywords like "Oud", "Mint", "Neroli", or "Saffron".'}
            </p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/20 text-xs font-semibold cursor-pointer"
            >
              {isAr ? 'إعادة تعيين وبدء التصفح' : 'Reset Search Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPerfumes.map((perfume) => (
              <PerfumeCard
                key={perfume.id}
                perfume={perfume}
                language={language}
                onSelect={(p) => setSelectedPerfume(p)}
                onAddToCart={(p, size) => handleAddToCart(p, size)}
                isWishlisted={wishlist.some((p) => p.id === perfume.id)}
                onToggleWishlist={handleToggleWishlist}
              />
            ))}
          </div>
        )}

      </section>

      {/* Featured Perfume Promo Block Banner */}
      <section className="bg-zinc-950 py-16 border-t border-zinc-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-amber-500/10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-6 sm:p-10 relative">
            
            {/* Absolute design label */}
            <span className="absolute top-4 left-4 bg-amber-500 text-black font-extrabold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded">
              {isAr ? 'العطر الملكي الأكثر تداولاً' : 'Best Selling Star Scent'}
            </span>
            
            {/* Left: Highlight detail */}
            <div className="text-right flex flex-col justify-center">
              <span className="text-[10px] uppercase text-amber-400 font-bold block mb-1">✓ {isAr ? 'إصدار فاخر خاص' : 'Premium Handcrafted Extrait'}</span>
              
              <h3 className="text-2xl sm:text-3xl font-serif font-black text-white mb-4">
                {isAr ? featuredPerfume.nameAr : featuredPerfume.nameEn}
              </h3>
              
              <p className="text-zinc-300 text-sm sm:text-base mb-6 font-light leading-relaxed">
                {isAr ? featuredPerfume.descriptionAr : featuredPerfume.descriptionEn}
              </p>
              
              <div className="flex gap-4 items-center justify-end font-serif mb-6">
                <span className="text-2xl font-black text-amber-300">{featuredPerfume.price100ml} {isAr ? 'د.م.' : 'DH'}</span>
                <span className="text-zinc-500 line-through text-sm">{featuredPerfume.price100ml + 120} {isAr ? 'د.م.' : 'DH'}</span>
              </div>

              <div className="flex flex-wrap gap-3 justify-end">
                <button
                  onClick={() => setSelectedPerfume(featuredPerfume)}
                  className="px-5 py-2.5 rounded-lg border border-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-900 text-xs font-semibold cursor-pointer"
                >
                  {isAr ? 'اكتشف النوتات والتركيبة الكلية' : 'Explore Scent Pyramid'}
                </button>
                <button
                  onClick={() => handleAddToCart(featuredPerfume, 100)}
                  className="px-6 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs cursor-pointer shadow-md flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{isAr ? 'احجز زجاجتك الكبيرة' : 'Reserve 100ml Decant'}</span>
                </button>
              </div>
            </div>

            {/* Right: Picture */}
            <div className="aspect-square w-full rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-950">
              <img 
                src={featuredPerfume.images[0]} 
                alt="" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Scent Quiz Interactive Wizard Block */}
      <ScentQuiz
        language={language}
        onSelectPerfume={(perfume) => setSelectedPerfume(perfume)}
        onAddToCart={(perfume, size) => handleAddToCart(perfume, size)}
      />

      {/* Moroccan Botanical Legacy Section */}
      <HeritageExplorer
        language={language}
      />

      {/* Customer Reviews Section */}
      <ReviewsSection
        language={language}
      />

      {/* Shipping details, Faqs and Direct operator WhatsApp contact card */}
      <ContactSection
        language={language}
      />

      {/* Modal: Perfume Individual details */}
      <AnimatePresence>
        {selectedPerfume && (
          <PerfumeDetailModal
            perfume={selectedPerfume}
            language={language}
            onClose={() => setSelectedPerfume(null)}
            onAddToCart={handleAddToCart}
            isWishlisted={wishlist.some((p) => p.id === selectedPerfume.id)}
            onToggleWishlist={() => handleToggleWishlist(selectedPerfume)}
          />
        )}
      </AnimatePresence>

      {/* Drawer: Shopping basket compiling whatsapp cart */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cart}
            onRemoveItem={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            language={language}
          />
        )}
      </AnimatePresence>

      {/* Elegant Moroccan Foothills Footer Block */}
      <footer className="bg-zinc-950 text-right text-zinc-500 py-12 border-t border-zinc-900 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-zinc-900 pb-10">
            
            {/* Nav links */}
            <div className="text-right">
              <h5 className="text-sm font-bold text-white mb-4">{isAr ? 'عناوين هامة سريعة' : 'Navigation Maps'}</h5>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#perfumes-catalog" className="hover:text-amber-400 transition-colors">{isAr ? 'تشكيلة وكتالوج العطور الفخمة' : 'Premium Perfume Galleries'}</a>
                </li>
                <li>
                  <a href="#quiz-section" className="hover:text-amber-400 transition-colors">{isAr ? 'الاستبيان ومستشار العطور الذكي' : 'Olfactory Matching Quiz'}</a>
                </li>
                <li>
                  <a href="#heritage-section" className="hover:text-amber-400 transition-colors">{isAr ? 'أصل الحكاية: كنوز الطبيعة المغربية' : 'Moroccan Botanical Legacy'}</a>
                </li>
                <li>
                  <a href="#reviews-section" className="hover:text-amber-400 transition-colors">{isAr ? 'مراجعات وتقييمات زبنائنا' : 'Original Client Reviews'}</a>
                </li>
              </ul>
            </div>

            {/* Shipping & Support */}
            <div className="text-right">
              <h5 className="text-sm font-bold text-white mb-4">{isAr ? 'الشحن والتواصل الفوري' : 'All-Morocco Deliveries'}</h5>
              <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                {isAr 
                  ? 'الشحن مجاني بالكامل والدفع عند الاستلام بعد معاينة الطرد لجميع مدن المغرب (الدار البيضاء، الرباط، طنجة، مراكش، فاس، وجدة، أكادير، العيون، إلخ).' 
                  : 'Bespoke hand-delivered door-to-door catalog shipments with cash-on-delivery. Zero advance booking fees.'}
              </p>
              
              <a 
                href="https://wa.me/212763819834" 
                target="_blank" 
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold hover:bg-emerald-500/20 transition-all font-mono"
              >
                <MessageCircle className="w-3.5 h-3.5 text-green-500" />
                <span>+212 763-819834</span>
              </a>
            </div>

            {/* Brand Intro info */}
            <div className="text-right flex flex-col items-end">
              <span className="font-serif text-lg font-extrabold text-amber-300">
                قَصْرُ الْعُطُورِ الْمَغْرِبِيَّةِ
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-teal-400 font-bold mb-3">
                L’ELIXIR SULTAN
              </span>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
                {isAr 
                  ? 'دار مغربية رائدة متخصصة بتقديم أرقى تركيبات العطور النباتية المستوحاة من الطبيعة البربرية الأطلسية بروح ملكية وسحر لا ينتهي، مع الحفاظ على التقاليد المحلية.' 
                  : 'Distinguished Moroccan perfumery, binding regional botanical legacies, pure orange floral distillations, and High Atlas woods with luxury royal callings.'}
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between text-xs pt-8 text-zinc-600 gap-4">
            <div>
              Designed & Managed with love near the Atlas mountains.
            </div>
            
            <div className="flex items-center gap-1 font-serif">
              <span>© {new Date().getFullYear()} Moroccan Perfumes Store. All traditional rights reserved.</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
