import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { Language } from '../types';

interface HeroProps {
  language: Language;
  scrollToCatalog: () => void;
  openQuiz: () => void;
}

export default function Hero({ language, scrollToCatalog, openQuiz }: HeroProps) {
  const isAr = language === 'ar';

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-zinc-950 overflow-hidden py-16">
      
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/perfume_hero_1781154380044.png"
          alt="Moroccan Perfumes Palace Interior"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transform transition-transform duration-[10000ms] ease-out hover:scale-100"
          referrerPolicy="no-referrer"
        />
        {/* Radial Dark Gradient Overlay to ensure readable typography */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-900/60" />
      </div>

      {/* Traditional Moroccan Geometric Floating Patterns */}
      <div className="absolute top-10 left-10 w-48 h-48 rounded-full border border-amber-500/5 ring-8 ring-amber-500/[0.01] pointer-events-none animate-spin-slow"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 rounded-full border border-teal-500/5 ring-16 ring-teal-500/[0.01] pointer-events-none animate-spin-slow-reverse"></div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Moroccan Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-6 uppercase tracking-wider"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{isAr ? 'عطور طبيعية %100 من قلب الأطلس' : '100% Artisanal Botanical Extracts'}</span>
        </motion.div>

        {/* Golden Moroccan Arch Display/Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black text-white leading-tight tracking-tight mb-6">
            {isAr ? (
              <>
                أسرار <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">الجاذبية الملكية</span> المغربية
              </>
            ) : (
              <>
                The Secret of <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">Moroccan Royalty</span>
              </>
            )}
          </h1>
        </motion.div>

        {/* Poetic description / Intro */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-zinc-300 max-w-2xl font-light mb-10 leading-relaxed"
        >
          {isAr ? (
            'دلل حواسك بنخبة فريدة من العطور الشرقية الممتازة. مزيج ساحر يجمع نقاء ورد قلعة مكونة، ونداوة أزهار برتقال الخميسات، وعنفوان أرز الأطلس الشامخ مع دفيء عنبر مراكش.'
          ) : (
            'Immerse your senses in elite Moroccan perfumery. Handcrafted elixirs weaving Kelaat M\'gouna’s dewy roses, wild Atlas cedar, imperial musk, and sun-kissed orange blossom into absolute majesty.'
          )}
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
        >
          {/* Main Explore button */}
          <button
            onClick={scrollToCatalog}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-500 text-black font-bold text-base hover:shadow-lg hover:shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer group"
            id="hero-explore-btn"
          >
            <span>{isAr ? 'تصفح تشكيلة العطور' : 'Explore Collections'}</span>
            <Compass className="w-5 h-5 group-hover:rotate-45 transition-transform" />
          </button>

          {/* Scent Quiz button */}
          <button
            onClick={openQuiz}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900/80 hover:bg-zinc-800 text-amber-200 hover:text-white font-semibold text-base border border-amber-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
            id="hero-quiz-btn"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>{isAr ? 'اعثر على عطرك المختار' : 'Find Your Signature'}</span>
          </button>
        </motion.div>

        {/* Highlight Banner / Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 pointer-events-none text-zinc-400 border-t border-amber-500/10 pt-8 w-full"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl font-serif font-semibold text-amber-300">8+</span>
            <span className="text-xs">{isAr ? 'عطور نادرة' : 'Luxurious Scents'}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-serif font-semibold text-amber-300">100%</span>
            <span className="text-xs">{isAr ? 'زيوت نقية مقطرة' : 'Moroccan Botany'}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-serif font-semibold text-amber-300">48h</span>
            <span className="text-xs">{isAr ? 'توصيل مجاني ومضمون' : 'Fast Morocco Delivery'}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-serif font-semibold text-amber-300">24/7</span>
            <span className="text-xs">{isAr ? 'استفسار عبر الواتساب' : 'WhatsApp Support'}</span>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
