import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RefreshCw, Check, Percent, Award, Bookmark } from 'lucide-react';
import { Language, Perfume, PerfumeCategory } from '../types';
import { QUIZ_QUESTIONS } from '../data/quiz';
import { PERFUMES } from '../data/perfumes';

interface ScentQuizProps {
  language: Language;
  onSelectPerfume: (perfume: Perfume) => void;
  onAddToCart: (perfume: Perfume, size: 50 | 100) => void;
}

export default function ScentQuiz({ language, onSelectPerfume, onAddToCart }: ScentQuizProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(-1); // -1 is intro state
  const [scores, setScores] = useState<Record<PerfumeCategory, number>>({
    oud: 0,
    amber: 0,
    rose: 0,
    citrus: 0
  });
  const [completed, setCompleted] = useState<boolean>(false);
  const [recommendedCategory, setRecommendedCategory] = useState<PerfumeCategory | null>(null);

  const isAr = language === 'ar';

  const startQuiz = () => {
    setScores({ oud: 0, amber: 0, rose: 0, citrus: 0 });
    setCurrentIndex(0);
    setCompleted(false);
    setRecommendedCategory(null);
  };

  const handleAnswer = (categoryMatch: PerfumeCategory[]) => {
    // Add score points
    const updatedScores = { ...scores };
    categoryMatch.forEach((cat) => {
      updatedScores[cat] = (updatedScores[cat] || 0) + 1;
    });
    setScores(updatedScores);

    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Calculate winner
      let winnerCat: PerfumeCategory = 'amber';
      let highestScore = -1;
      (Object.keys(updatedScores) as PerfumeCategory[]).forEach((cat) => {
        if (updatedScores[cat] > highestScore) {
          highestScore = updatedScores[cat];
          winnerCat = cat;
        }
      });
      setRecommendedCategory(winnerCat);
      setCompleted(true);
    }
  };

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];

  // Match perfumes matching recommended category
  const matchedPerfumes = PERFUMES.filter(
    (p) => p.category === recommendedCategory
  ).slice(0, 2); // Show top 2 matching

  const categoryLabels: Record<PerfumeCategory, { ar: string; en: string; descAr: string; descEn: string }> = {
    oud: {
      ar: 'مجموعة العود والأخشاب النبيلة',
      en: 'Royal Woods & Oud Collection',
      descAr: 'تتميز بمزيج غني من أخشاب الأرز العطرية، البخور، والعود النقي ذو الثبات الأسطوري والوقار المهيب.',
      descEn: 'Anchored by high mountain cedarwoods, sacred frankincense, and aged Cambodian agarwood extracts for unparalleled prestige.'
    },
    amber: {
      ar: 'مجموعة العنبر والتوابل الدافئة',
      en: 'Imperial Amber & Spicy Saffron',
      descAr: 'تتميز الغموض الحاد ودفء القرفة، الفانيليا المدغشقرية، والمسك البودري لتعطيك إحساساً بالأمان والترحيب.',
      descEn: 'Warm sand textures blended with saffron, cardamom, liquid golden amber resins, and cozy vanilla skin finishes.'
    },
    rose: {
      ar: 'مجموعة الورد الدمشقي والزهور الندية',
      en: 'Damask Rose & Majestic Floral',
      descAr: 'بتلات الورد الطازجة ووديان مغطاة بالزهور البرية مع لمسات خفيفة من المسك الأبيض النقي والفاكهة الحلوة.',
      descEn: 'Fresh blooming mountain rose valleys, garden jasmine petals, and sweet wild berries kissed by silk musk.'
    },
    citrus: {
      ar: 'مجموعة النيرولي والمسك الأبيض المنعش',
      en: 'Sparkling Neroli & Iced Mint Tea',
      descAr: 'زهور البرتقال المنعشة والنعناع البلدي مع حمضيات صقلية لإشعور دائم بالنظافة والطاقة الحيوية والبهجة.',
      descEn: 'Bright, citrusy, and leafy with orange blossom extracts, crushed mint tea leaves, and crystalline white clean musk.'
    }
  };

  return (
    <section className="bg-zinc-950 py-20 border-t border-amber-500/5" id="quiz-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Border Traditional Line Container */}
        <div className="bg-zinc-900 border border-amber-500/20 rounded-3xl p-6 sm:p-10 relative overflow-hidden shadow-2xl">
          
          {/* Top traditional details */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-500 via-teal-500 to-amber-500"></div>

          {/* Intro State */}
          {currentIndex === -1 && (
            <div className="text-center py-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-semibold mb-4 border border-amber-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAr ? 'مستشار الذكاء العطري' : 'AI Olfactory Profiler'}</span>
              </div>
              
              <h3 className="text-3xl sm:text-4xl font-serif font-black text-white mb-4">
                {isAr ? 'اكتشف عطرك الأندلسي المناسب لشخصيتك' : 'Discover Your Perfect Moroccan Scent'}
              </h3>
              
              <p className="text-zinc-300 max-w-xl mx-auto text-sm sm:text-base leading-relaxed mb-8">
                {isAr 
                  ? 'أجب عن 3 أسئلة حسية سريعة وسيقوم مستشارنا بربط تفضيلاتك النفسية بأفضل العطور المغربية التراثية المتطابقة مع دوقك الرفيع.' 
                  : 'Answer 3 sensory questions about your memories and mood. We will match your scent personality to our authentic premium fragrant creations.'}
              </p>

              <button
                onClick={startQuiz}
                className="px-8 py-3.5 rounded-xl bg-amber-500 text-black font-extrabold text-base hover:bg-amber-400 active:scale-98 transition-all shadow-xl shadow-amber-500/10 cursor-pointer inline-flex items-center gap-2 group"
                id="start-quiz-btn"
              >
                <span>{isAr ? 'ابدأ الاستكشاف الآن' : 'Begin Scent Profiling'}</span>
                <ArrowRight className={`w-4 h-4 group-hover:translate-x-1 transition-transform ${isAr ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}

          {/* Question Stepper State */}
          {currentIndex >= 0 && !completed && currentQuestion && (
            <div>
              {/* Progress Bar */}
              <div className="flex items-center justify-between mb-6 text-xs text-zinc-500">
                <span>
                  {isAr ? 'المستوى' : 'Question'} {currentIndex + 1} / {QUIZ_QUESTIONS.length}
                </span>
                <div className="w-32 bg-zinc-800 h-1.5 rounded-full overflow-hidden ml-2">
                  <div 
                    className="bg-amber-500 h-full transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Text */}
              <h4 className="text-xl sm:text-2xl font-serif font-bold text-white mb-8 border-r-4 border-amber-500 pr-3">
                {isAr ? currentQuestion.textAr : currentQuestion.textEn}
              </h4>

              {/* Options Stack */}
              <div className="grid grid-cols-1 gap-4">
                <AnimatePresence mode="wait">
                  {currentQuestion.options.map((opt, oIdx) => (
                    <motion.button
                      key={opt.id}
                      initial={{ opacity: 0, x: isAr ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: oIdx * 0.08 }}
                      onClick={() => handleAnswer(opt.categoryMatch)}
                      className="w-full text-right p-5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/55 hover:bg-amber-500/[0.02] active:bg-amber-500/[0.05] transition-all text-zinc-200 text-sm md:text-base font-medium flex items-center justify-between group cursor-pointer"
                      id={`quiz-option-${opt.id}`}
                    >
                      <span className="text-right leading-relaxed flex-1">
                        {isAr ? opt.textAr : opt.textEn}
                      </span>
                      <span className="w-6 h-6 rounded-full border border-zinc-700 flex items-center justify-center bg-zinc-900 group-hover:border-amber-400 group-hover:bg-amber-500/10 text-transparent group-hover:text-amber-400 font-extrabold text-xs transition-colors shrink-0 ml-4">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Results State */}
          {completed && recommendedCategory && (
            <div className="text-center">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 text-xs font-semibold mb-4 border border-teal-500/20">
                <Award className="w-3.5 h-3.5" />
                <span>{isAr ? 'عطرك الأساسي المتطابق' : 'Your Perfect Scent Profile Match'}</span>
              </div>

              {/* Matching category Title */}
              <h4 className="text-2xl sm:text-3xl font-serif font-black text-amber-300 mb-2">
                {isAr ? categoryLabels[recommendedCategory].ar : categoryLabels[recommendedCategory].en}
              </h4>
              <p className="text-zinc-400 max-w-xl mx-auto text-xs sm:text-sm leading-relaxed mb-8">
                {isAr ? categoryLabels[recommendedCategory].descAr : categoryLabels[recommendedCategory].descEn}
              </p>

              {/* Matched Perfumes Displays */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10">
                {matchedPerfumes.length > 0 ? (
                  matchedPerfumes.map((perfume) => (
                    <div 
                      key={perfume.id}
                      className="bg-zinc-950 rounded-xl border border-amber-500/10 p-4 text-right flex flex-col justify-between"
                      id={`quiz-match-${perfume.id}`}
                    >
                      <div>
                        {/* Perfume Card Media */}
                        <div className="aspect-square w-full rounded-lg overflow-hidden bg-zinc-900 mb-3 relative group">
                          <img 
                            src={perfume.images[0]} 
                            alt={isAr ? perfume.nameAr : perfume.nameEn}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        {/* Title and Price */}
                        <h5 className="text-base font-bold text-white mb-1">
                          {isAr ? perfume.nameAr : perfume.nameEn}
                        </h5>
                        <p className="text-xs text-amber-400 font-medium mb-2">
                          {isAr ? perfume.taglineAr : perfume.taglineEn}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-zinc-400 mb-4 border-t border-zinc-900 pt-2">
                          <span>{isAr ? 'يبدأ من:' : 'From:'}</span>
                          <span className="text-amber-300 font-bold">{perfume.price50ml} DH</span>
                        </div>
                      </div>

                      {/* Action trigger buttons */}
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <button
                          onClick={() => onSelectPerfume(perfume)}
                          className="py-2.5 rounded-lg border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 text-xs font-semibold cursor-pointer"
                          id={`quiz-view-detail-${perfume.id}`}
                        >
                          {isAr ? 'عرض التفاصيل' : 'View Details'}
                        </button>
                        <button
                          onClick={() => onAddToCart(perfume, 50)}
                          className="py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs cursor-pointer flex items-center justify-center gap-1"
                          id={`quiz-add-cart-${perfume.id}`}
                        >
                          <span>{isAr ? 'إضافة للحقيبة' : 'Add to Cart'}</span>
                        </button>
                      </div>

                    </div>
                  ))
                ) : (
                  <p className="text-zinc-500 col-span-2 text-sm">{isAr ? 'جاري البحث في الأرشيف...' : 'Locating matches...'}</p>
                )}
              </div>

              {/* Buttons Bottom */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <button
                  onClick={startQuiz}
                  className="px-6 py-2.5 rounded-xl border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900 font-semibold text-xs cursor-pointer inline-flex items-center gap-1.5"
                  id="quiz-retake-btn"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة تشخيص عطري جديد' : 'Retake Scent Profiler'}</span>
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </section>
  );
}
