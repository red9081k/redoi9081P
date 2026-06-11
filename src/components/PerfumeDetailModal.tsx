import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Shield, Award, Sparkles, MessageCircle, ShoppingBag, Eye, Star, Compass, PenTool } from 'lucide-react';
import { Perfume, Language } from '../types';

interface PerfumeDetailModalProps {
  perfume: Perfume;
  language: Language;
  onClose: () => void;
  onAddToCart: (perfume: Perfume, size: 50 | 100, customEngrav?: string) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
}

export default function PerfumeDetailModal({
  perfume,
  language,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist
}: PerfumeDetailModalProps) {
  const [activeImgIdx, setActiveImgIdx] = useState<number>(0);
  const [selectedSize, setSelectedSize] = useState<50 | 100>(100);
  const [engravingText, setEngravingText] = useState<string>('');
  
  const isAr = language === 'ar';
  const price = selectedSize === 50 ? perfume.price50ml : perfume.price100ml;

  // Generate direct quick buy whatsapp link
  const handleQuickWhatsAppOrder = () => {
    const spaceToPlus = (str: string) => encodeURIComponent(str);
    const textMsg = isAr 
      ? `مرحباً قصر العطور المغربية، أود طلب العطر التالي مباشرة:
      
- العطر: *${perfume.nameAr}*
- الحجم: *${selectedSize} مل*
- السعر: *${price} د.م.*
${engravingText ? `- طلب حفر مخصص على الزجاجة: *"${engravingText}"*` : ''}

شكراً جزيلاً لكم، وأرجو تأكيد الجاهزية والتوصيل!`
      : `Hello Moroccan Perfumes Palace, I would like to order this fragrance directly:
      
- Fragrance: *${perfume.nameEn}*
- Size: *${selectedSize}ml*
- Price: *${price} DH*
${engravingText ? `- Custom Glass Engraving: *"${engravingText}"*` : ''}

Thank you! Kindly confirm availability and delivery timelines.`;

    const whatsappUrl = `https://wa.me/212763819834?text=${spaceToPlus(textMsg)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleAddToCartClick = () => {
    onAddToCart(perfume, selectedSize, engravingText.trim() ? engravingText.trim() : undefined);
    // Alert or confirmation can be done in state on the header/parent, or clear form
    setEngravingText('');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" id={`detail-modal-${perfume.id}`}>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="flex min-h-full items-center justify-center p-4 sm:p-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative transform overflow-hidden rounded-3xl bg-zinc-950 border border-amber-500/10 text-right text-zinc-100 shadow-2xl transition-all w-full max-w-5xl"
        >
          
          {/* Close trigger button */}
          <button
            onClick={onClose}
            className="absolute top-4 left-4 z-10 p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
            
            {/* COLUMN 1: Image Gallery Carousel (5 cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-4">
              
              {/* Main Image Frame */}
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-zinc-900 relative border border-zinc-900 shadow-lg group">
                <img
                  src={perfume.images[activeImgIdx]}
                  alt={isAr ? perfume.nameAr : perfume.nameEn}
                  className="w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                
                {/* Save to wish list */}
                <button
                  onClick={onToggleWishlist}
                  className={`absolute bottom-4 left-4 p-3 rounded-full backdrop-blur-sm border transition-colors cursor-pointer ${
                    isWishlisted 
                      ? 'bg-red-500/10 border-red-500/30 text-red-500' 
                      : 'bg-zinc-950/60 border-zinc-800 text-zinc-300 hover:text-red-400 hover:bg-zinc-950/80'
                  }`}
                >
                  <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                </button>
              </div>

              {/* Thumbnails list */}
              <div className="flex gap-3 overflow-x-auto py-1">
                {perfume.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-square w-16 sm:w-20 rounded-xl overflow-hidden bg-zinc-900 border-2 transition-all cursor-pointer shrink-0 ${
                      activeImgIdx === idx 
                        ? 'border-amber-500 scale-102 ring-2 ring-amber-500/20' 
                        : 'border-zinc-800 opacity-60 hover:opacity-100 hover:border-zinc-700'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt="" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer" 
                    />
                  </button>
                ))}
              </div>

              {/* Scent Properties Badges (Longevity & Sillage) */}
              <div className="grid grid-cols-2 gap-4 bg-zinc-900/60 rounded-2xl p-4 border border-zinc-900 mt-2">
                <div className="text-center pt-1">
                  <p className="text-[10px] text-amber-300 uppercase tracking-widest font-semibold mb-1">
                    {isAr ? 'الثبات والتركيز' : 'Longevity Profile'}
                  </p>
                  <div className="flex justify-center gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < perfume.longevity ? 'fill-amber-400' : 'text-zinc-700'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-400 mt-1 block">
                    {perfume.longevity >= 5 ? (isAr ? 'أكثر من 24 ساعة' : 'Excellent (24h+)') : (isAr ? 'يدوم طويلاً' : 'Long lasting')}
                  </span>
                </div>

                <div className="text-center pt-1 border-r border-zinc-850">
                  <p className="text-[10px] text-teal-300 uppercase tracking-widest font-semibold mb-1">
                    {isAr ? 'الفوحان والانتشار' : 'Sillage Rating'}
                  </p>
                  <div className="flex justify-center gap-0.5 text-teal-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < perfume.sillage ? 'fill-teal-400' : 'text-zinc-700'}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-zinc-400 mt-1 block">
                    {perfume.sillage >= 5 ? (isAr ? 'قوي جداً وفواح' : 'Strong & Heavy') : (isAr ? 'معتدل راقي' : 'Moderate Elegant')}
                  </span>
                </div>
              </div>

            </div>

            {/* COLUMN 2: Details and Actions (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between text-right">
              
              <div>
                {/* Concentration Badge */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-200 text-xs font-semibold mb-3 border border-amber-500/20">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  <span>{isAr ? perfume.concentrationAr : perfume.concentrationEn}</span>
                </span>

                {/* Main Titles */}
                <h3 className="text-3xl sm:text-4xl font-serif font-extrabold text-white">
                  {isAr ? perfume.nameAr : perfume.nameEn}
                </h3>
                <p className="text-teal-400 font-medium text-xs sm:text-sm tracking-wider mt-1.5">
                  {isAr ? `عطر ${perfume.genderAr} ملوكي` : `Premium ${perfume.genderEn} Fragrance`}
                </p>

                {/* poetics story */}
                <p className="text-zinc-300 font-light text-sm sm:text-base leading-relaxed mt-4 mb-6">
                  {isAr ? perfume.descriptionAr : perfume.descriptionEn}
                </p>

                {/* Scent story accordion style */}
                <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-4 mb-6">
                  <p className="text-[10px] text-amber-300 uppercase tracking-widest font-semibold mb-1">
                    {isAr ? 'حكاية وتاريخ العطر' : 'Fragrance Narrative'}
                  </p>
                  <p className="text-zinc-400 text-xs italic leading-relaxed">
                    "{isAr ? perfume.storyAr : perfume.storyEn}"
                  </p>
                </div>

                {/* Detailed Olfactory Notes Breakdown */}
                <div className="space-y-4 mb-6 text-right">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-450 border-b border-zinc-900 pb-2 flex items-center justify-end gap-1">
                    <span>{isAr ? 'الهرم العطري والتكوين' : 'Olfactory Pyramid and Notes'}</span>
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Top notes */}
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block mb-1">
                        {isAr ? '1. القمّة العلوية' : '1. Top Notes'}
                      </span>
                      <p className="text-xs text-zinc-300">
                        {isAr ? perfume.topNotesAr.join(' • ') : perfume.topNotesEn.join(' • ')}
                      </p>
                    </div>

                    {/* Heart notes */}
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest block mb-1">
                        {isAr ? '2. القلب النابض' : '2. Heart Notes'}
                      </span>
                      <p className="text-xs text-zinc-300">
                        {isAr ? perfume.heartNotesAr.join(' • ') : perfume.heartNotesEn.join(' • ')}
                      </p>
                    </div>

                    {/* Base notes */}
                    <div className="bg-zinc-900/60 p-3 rounded-xl border border-zinc-850">
                      <span className="text-[10px] font-bold text-pink-400 uppercase tracking-widest block mb-1">
                        {isAr ? '3. القاعدة المثبّتة' : '3. Base Notes'}
                      </span>
                      <p className="text-xs text-zinc-300">
                        {isAr ? perfume.baseNotesAr.join(' • ') : perfume.baseNotesEn.join(' • ')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form: Premium customization / Engraving */}
                <div className="bg-zinc-900/70 border border-amber-500/10 rounded-2xl p-4 mb-6">
                  <label className="flex items-center justify-end gap-2 text-xs font-bold text-amber-300 mb-2 cursor-pointer">
                    <span>{isAr ? 'حفر إسم مخصص على الزجاجة (مجاناً)' : 'Custom Bottle Glass Engraving (Free Accessory)'}</span>
                    <PenTool className="w-3.5 h-3.5" />
                  </label>
                  <p className="text-[10px] text-zinc-500 mb-2">
                    {isAr ? 'اكتب الإسم أو الحروف التي تود حفرها بالليزر على الزجاجة لجعلها هدية لا تنسى.' : 'Engrave a professional laser-cut name or date on the glass bottle. Ideal for premium gifts.'}
                  </p>
                  <input
                    type="text"
                    maxLength={25}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    placeholder={isAr ? 'أمثلة: أمل، أحمد، 1998, Yassine...' : 'e.g. Fatima, Bilal, 2026, Love...'}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs text-right text-white focus:outline-none focus:border-amber-500 placeholder-zinc-700"
                  />
                </div>

              </div>

              {/* Purchase Actions Row */}
              <div className="border-t border-zinc-900 pt-6 mt-4">
                {/* Size toggle & Price */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                  
                  {/* Size buttons */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-zinc-400 ml-2">{isAr ? 'اختر حجم العبوة:' : 'Select Bottle Size:'}</span>
                    <button
                      onClick={() => setSelectedSize(50)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedSize === 50 
                          ? 'bg-amber-500 text-black border-amber-400 font-black shadow-md' 
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      50 {isAr ? 'مل' : 'ml'}
                    </button>
                    <button
                      onClick={() => setSelectedSize(100)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        selectedSize === 100 
                          ? 'bg-amber-500 text-black border-amber-400 font-black shadow-md' 
                          : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'
                      }`}
                    >
                      100 {isAr ? 'مل' : 'ml'}
                    </button>
                  </div>

                  {/* Pricing and shipping warning */}
                  <div className="text-left">
                    <div className="flex items-baseline justify-end gap-1 font-serif">
                      <span className="text-3xl font-black text-amber-300">{price} </span>
                      <span className="text-sm text-zinc-400">{isAr ? 'درهم مغربي (د.م.)' : 'DH (Moroccan Dirham)'}</span>
                    </div>
                    <span className="text-[10px] text-teal-400 block mt-0.5">
                      {isAr ? '✓ التوصيل مجاني والدفع نقداً عند المستلم' : '✓ Free home delivery & cash on delivery in Morocco'}
                    </span>
                  </div>

                </div>

                {/* Actions Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* Add to shopping bag */}
                  <button
                    onClick={handleAddToCartClick}
                    className="w-full py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm border border-zinc-800 hover:border-zinc-700 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id={`detail-add-cart-btn-${perfume.id}`}
                  >
                    <ShoppingBag className="w-4.5 h-4.5 text-amber-400" />
                    <span>{isAr ? 'إضافة إلى حقيبة المشتريات' : 'Add to Shopping Bag'}</span>
                  </button>

                  {/* Direct WhatsApp Instant checkout */}
                  <button
                    onClick={handleQuickWhatsAppOrder}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-sm shadow-xl shadow-green-950/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id={`detail-whatsapp-btn-${perfume.id}`}
                  >
                    <MessageCircle className="w-4.5 h-4.5 stroke-[2.5]" />
                    <span>{isAr ? 'طلب سريع فوري عبر الواتساب' : 'Instantly Order via WhatsApp'}</span>
                  </button>

                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </div>

    </div>
  );
}
