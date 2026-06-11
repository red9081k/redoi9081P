import { useState } from 'react';
import { Heart, ShoppingCart, Eye, Star, Sparkles } from 'lucide-react';
import { Perfume, Language } from '../types';

interface PerfumeCardProps {
  key?: string;
  perfume: Perfume;
  language: Language;
  onSelect: (perfume: Perfume) => void;
  onAddToCart: (perfume: Perfume, size: 50 | 100) => void;
  isWishlisted: boolean;
  onToggleWishlist: (perfume: Perfume) => void;
}

export default function PerfumeCard({
  perfume,
  language,
  onSelect,
  onAddToCart,
  isWishlisted,
  onToggleWishlist
}: PerfumeCardProps) {
  const [selectedSize, setSelectedSize] = useState<50 | 100>(50);
  const isAr = language === 'ar';

  const price = selectedSize === 50 ? perfume.price50ml : perfume.price100ml;

  const categoryLabels: Record<string, { ar: string; en: string; bg: string; text: string }> = {
    oud: { ar: 'عود وأخشاب', en: 'Oud & Woods', bg: 'bg-emerald-950/80 border-emerald-500/20', text: 'text-emerald-400' },
    amber: { ar: 'عنبر وتوابل', en: 'Amber & Spices', bg: 'bg-amber-950/80 border-amber-500/20', text: 'text-amber-400' },
    rose: { ar: 'ورد وأزهار', en: 'Rose & Florals', bg: 'bg-pink-950/80 border-pink-500/20', text: 'text-pink-400' },
    citrus: { ar: 'نيرولي وحمضيات', en: 'Neroli & Citrus', bg: 'bg-teal-950/80 border-teal-500/20', text: 'text-teal-400' }
  };

  const currentLabel = categoryLabels[perfume.category] || categoryLabels.amber;

  return (
    <div 
      className="group relative bg-zinc-900 border border-amber-500/[0.06] rounded-2xl overflow-hidden hover:border-amber-500/25 transition-all text-right flex flex-col justify-between"
      id={`perfume-card-${perfume.id}`}
    >
      
      {/* Absolute Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {/* Wishlist Button */}
        <button
          onClick={() => onToggleWishlist(perfume)}
          className={`p-2 rounded-full backdrop-blur-sm shadow-md transition-colors border cursor-pointer ${
            isWishlisted
              ? 'bg-red-500/10 border-red-500/30 text-red-500'
              : 'bg-zinc-950/60 border-zinc-900 text-zinc-300 hover:text-red-400 hover:bg-zinc-950/80'
          }`}
          title={isAr ? 'حفظ للمفضلة' : 'Add to Wishlist'}
          id={`wishlist-btn-${perfume.id}`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
        </button>
      </div>

      {/* Visual Product showcase image with overlay controls */}
      <div 
        onClick={() => onSelect(perfume)}
        className="aspect-square w-full relative overflow-hidden bg-zinc-950 group-hover:cursor-pointer"
      >
        <img
          src={perfume.images[0]}
          alt={isAr ? perfume.nameAr : perfume.nameEn}
          className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-[600ms] ease-out"
          referrerPolicy="no-referrer"
        />
        {/* Shadow Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-zinc-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="px-4 py-2 bg-amber-500 text-black text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-xl transform scale-90 group-hover:scale-100 transition-transform">
            <Eye className="w-4 h-4" />
            <span>{isAr ? 'عرض التفاصيل الكاملة' : 'View Full Details'}</span>
          </span>
        </div>

        {/* Perfume Category Floating Label */}
        <span 
          className={`absolute bottom-3 right-3 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${currentLabel.bg} ${currentLabel.text}`}
        >
          {isAr ? currentLabel.ar : currentLabel.en}
        </span>
      </div>

      {/* Product Information Box */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="text-right">
          {/* Rating */}
          <div className="flex items-center justify-end gap-1 mb-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star 
                key={star}
                className={`w-3 h-3 ${star <= perfume.longevity ? 'fill-amber-400 text-amber-400' : 'text-zinc-650'}`}
              />
            ))}
            <span className="text-[10px] text-zinc-500 mr-1">({perfume.longevity}.0)</span>
          </div>

          {/* Title */}
          <h4 
            onClick={() => onSelect(perfume)}
            className="text-lg font-serif font-bold text-white leading-snug group-hover:text-amber-300 transition-colors cursor-pointer"
          >
            {isAr ? perfume.nameAr : perfume.nameEn}
          </h4>

          {/* Slogan */}
          <p className="text-zinc-400 text-xs font-light line-clamp-1 mt-1 mb-3">
            {isAr ? perfume.taglineAr : perfume.taglineEn}
          </p>
        </div>

        <div className="mt-auto border-t border-zinc-800/60 pt-3">
          {/* Size Choice Row */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1.5" id={`size-selector-${perfume.id}`}>
              <button
                onClick={() => setSelectedSize(50)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                  selectedSize === 50
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/40'
                    : 'bg-zinc-950 text-zinc-500 border-zinc-850 hover:text-zinc-300'
                }`}
              >
                50 {isAr ? 'مل' : 'ml'}
              </button>
              <button
                onClick={() => setSelectedSize(100)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                  selectedSize === 100
                    ? 'bg-amber-500/10 text-amber-300 border-amber-500/40'
                    : 'bg-zinc-950 text-zinc-500 border-zinc-850 hover:text-zinc-300'
                }`}
              >
                100 {isAr ? 'مل' : 'ml'}
              </button>
            </div>
            
            {/* Price section */}
            <div className="text-left font-serif">
              <span className="text-lg font-black text-amber-300">{price} </span>
              <span className="text-xs text-zinc-400 font-sans">{isAr ? 'د.م.' : 'DH'}</span>
            </div>
          </div>

          {/* Order / Bag actions */}
          <div className="grid grid-cols-6 gap-2">
            <button
              onClick={() => onSelect(perfume)}
              className="col-span-2 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 transition-colors text-xs font-semibold flex items-center justify-center cursor-pointer"
              title={isAr ? 'عرض التفاصيل' : 'Quick View'}
              id={`card-view-btn-${perfume.id}`}
            >
              <span>{isAr ? 'استعراض' : 'Detail'}</span>
            </button>
            
            <button
              onClick={() => onAddToCart(perfume, selectedSize)}
              className="col-span-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold transition-all text-xs flex items-center justify-center gap-1 cursor-pointer active:scale-97 shadow-lg shadow-amber-500/[0.04]"
              id={`card-add-btn-${perfume.id}`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>{isAr ? 'إضافة للحقيبة' : 'Add to Bag'}</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
