import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TreePine, Flower2, Heart, Award, MapPin, Sparkles, Calendar } from 'lucide-react';
import { Language } from '../types';

interface HeritageExplorerProps {
  language: Language;
}

interface HeritageItem {
  id: string;
  nameAr: string;
  nameEn: string;
  regionAr: string;
  regionEn: string;
  seasonAr: string;
  seasonEn: string;
  descriptionAr: string;
  descriptionEn: string;
  scentProfileAr: string;
  scentProfileEn: string;
  culturalStoryAr: string;
  culturalStoryEn: string;
  image: string;
  color: string;
}

const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'rose',
    nameAr: 'الورد الدمشقي (مكونة)',
    nameEn: 'Damask Rose of M\'gouna',
    regionAr: 'وادي الورود، قلعة مكونة (الأطلس الكبير)',
    regionEn: 'Valley of Roses, Kelaat M\'gouna (High Atlas)',
    seasonAr: 'الربيع (أبريل - ماي)',
    seasonEn: 'Spring (April - May)',
    descriptionAr: 'ورد دمشقي نادر ذو لون وردي متألق، ينمو على ضفاف المزارع الجبلية ويسقى بمياه ثلوج جبال الأطلس.',
    descriptionEn: 'A rare pink damask rose that thrives on high-altitude terraced valleys, irrigated naturally by melting High Atlas snow.',
    scentProfileAr: 'زهري كثيف، حلو، منعش، غني، مع مسحة من العسل الأخضر الطازج.',
    scentProfileEn: 'Rich, honeyed, opulent floral, deep with undercurrents of sweet morning dew and green grass.',
    culturalStoryAr: 'يتم التقاط الورود عند الفجر وتوضع في سلال قصب تقليدية، ثم تؤخذ ليتم تقطيرها في المصانع لإنتاج زيت الورد المغربي الأغلى قيمة عالمياً والمستخدم في أفخم العطور العالمية.',
    culturalStoryEn: 'Handpicked at dawn before the sun dries the petals’ natural oils, the harvest is weighed and copper-distilled on site. It takes four tons of fresh petals to produce a single liter of pure rose absolute.',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600',
    color: 'from-pink-500/20 to-rose-700/20'
  },
  {
    id: 'neroli',
    nameAr: 'زهر البرتقال (النيرولي)',
    nameEn: 'Moroccan Orange Blossom',
    regionAr: 'بساتين الخميسات وسيدي سليمان وحقول سوس',
    regionEn: 'Khemisset orchards, Sidi Slimane & Souss Valley',
    seasonAr: 'أواخر الشتاء والربيع (مارس)',
    seasonEn: 'Late Winter & Early Spring (March)',
    descriptionAr: 'براعم الزهور البيضاء الرقيقة لشجرة البرتقال المر (الرند)، رمز النقاء والانتعاش المغربي الأصيل.',
    descriptionEn: 'The delicate star-shaped white blossoms of the bitter orange tree, a true symbol of Moroccan purity and garden legacy.',
    scentProfileAr: 'عشبي حمضي، زهري ناصع، عسلي، يبعث على الراحة النفسية التامة والتفاؤل.',
    scentProfileEn: 'Fresh, citrusy-green floral, intensely sweet and honey-faceted, highly uplifting to the spirit.',
    culturalStoryAr: 'تقليد مغربي متجذر؛ تجتمع العائلات في الربيع "لتقطير الزهر" بمستقطر نحاسي تقليدي، ليُحفظ ماؤه العطر للحلويات والترحيب بالضيوف برشه على الأيدي.',
    culturalStoryEn: 'An iconic spring ritual: family generations gather under trees to collect blossoms over sheets spread onto the ground. The flowers are instantly distilled in grand traditional copper alembics for cosmetics, baking, and welcoming guests.',
    image: 'https://images.unsplash.com/photo-1615655404746-8f058e875759?auto=format&fit=crop&q=80&w=600',
    color: 'from-amber-400/20 to-teal-600/20'
  },
  {
    id: 'cedar',
    nameAr: 'خشب أرز الأطلس',
    nameEn: 'Wild Atlas Cedarwood',
    regionAr: 'غابات الأرز بالملت الرطب (إفران وعين اللوح)',
    regionEn: 'High Cedar Forests, Ifrane & Middle Atlas',
    seasonAr: 'طوال السنة (دائم الخضرة)',
    seasonEn: 'Year-round (Evergreen)',
    descriptionAr: 'شجرة هرمية شامخة تعيش لقرون، خشبها قوي مشبع براتنج عطري طبيعي يمنع عنها الحشرات والأمراض.',
    descriptionEn: 'A majestic, long-living evergreen tree with dense wood, heavily saturated with aromatic cedar oil that preserves it forever.',
    scentProfileAr: 'خشبي ترابي، دخاني ناعم، بلسمي، غني بنفحات الغابات النظيفة والراتنج الصمغي.',
    scentProfileEn: 'Richly woody, deep balsamic, slightly smoky, capturing forest air, pencil shavings, and warm resinous undertones.',
    culturalStoryAr: 'استخدم خشب الأرز قديماً لبناء القصور والأقواس والمساجد الكبرى لفخامته وصموده برائحة عطرة تدوم لقرون. زيته العطري يمنح العطور ثباتاً جباراً وهيبة رجالية واضحة.',
    culturalStoryEn: 'Atlas Cedarwood is a pillar of Morocco’s architectural heritage, providing durable ceilings in riads and historical structures. In perfumery, its essential oil provides an exceptional base note fixing other elements and adding rich, masculine majesty.',
    image: 'https://images.unsplash.com/photo-144816155-12df9643f363?auto=format&fit=crop&q=80&w=600',
    color: 'from-emerald-600/20 to-green-900/20'
  },
  {
    id: 'amber',
    nameAr: 'العنبر الملكي والمسك الكوني',
    nameEn: 'Sahara Amber & Musk',
    regionAr: 'الكثبان الرملية الذهبية (مرزوكة ومحاميد الغزلان)',
    regionEn: 'Golden Sahara Dunes, Merzouga & M’hamid',
    seasonAr: 'الخريف والشتاء (موسم الليالي الصافية)',
    seasonEn: 'Autumn & Winter (Season of clear cold nights)',
    descriptionAr: 'توليفة تقليدية مغبرة دافئة من الراتنجات الطبيعية النادرة والصمغ تخلط مع المسك لتمنح الدفء والأمان.',
    descriptionEn: 'A rich traditional warm blend of wild resins, tree saps, and crystalline musk, designed to convey physical warmth and luxury.',
    scentProfileAr: 'دافئ، كريمي حلو، مغبر، جلدي وبودري ناعم، يذكرك بلمسة البودرة الفاخرة.',
    scentProfileEn: 'Delicate powdery sweet, sensual warmth, creamy vanilla undertones, skin-resembling base.',
    culturalStoryAr: 'على مر العصور، كان تجار الجنوب يقسمون العنبر والمسك كأثمن الهدايا في أسواق مراكش وفاس. هذا المزيج يوفر عمقاً ساحراً يدوم طويلاً للعطور ليعطي هيبة لا تزول.',
    culturalStoryEn: 'Historically, desert Nomads blended local botanical tree resins with musk crystals to create highly concentrated perfume solid blocks. This warm blend remains the ultimate longevity anchor in modern oriental perfumery.',
    image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&q=80&w=600',
    color: 'from-yellow-600/20 to-amber-900/20'
  }
];

export default function HeritageExplorer({ language }: HeritageExplorerProps) {
  const [activeTab, setActiveTab] = useState<string>('rose');
  const isAr = language === 'ar';

  const activeItem = HERITAGE_ITEMS.find((item) => item.id === activeTab) || HERITAGE_ITEMS[0];

  return (
    <section className="bg-zinc-900 py-20 border-t border-amber-500/5 relative overflow-hidden" id="heritage-section">
      {/* Decorative Traditional Border line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-2">
            <span className="p-2 bg-amber-500/10 rounded-full border border-amber-500/20 text-amber-300">
              <Award className="w-5 h-5" />
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            {isAr ? 'أصل الحكاية: كنوز الطبيعة المغربية' : 'The Botanical Legacy of Morocco'}
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base">
            {isAr 
              ? 'تذوق أندر المكونات الطبيعية المستوحاة من الجبال والوديان والواحات والرمال التي ترسم بهوية عطورنا الاستثنائية.' 
              : 'Discover the exceptional geographic roots and raw organic ingredients that define the scent DNA of our boutique creations.'}
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-10 max-w-2xl mx-auto">
          {HERITAGE_ITEMS.map((item) => {
            const isActive = item.id === activeTab;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 border ${
                  isActive
                    ? 'bg-amber-500 text-black border-amber-400 shadow-lg shadow-amber-500/10 scale-103'
                    : 'bg-zinc-950 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
                }`}
                id={`tab-btn-${item.id}`}
              >
                {item.id === 'rose' && <Flower2 className="w-4 h-4" />}
                {item.id === 'neroli' && <Sparkles className="w-4 h-4" />}
                {item.id === 'cedar' && <TreePine className="w-4 h-4" />}
                {item.id === 'amber' && <Heart className="w-4 h-4" />}
                <span>{isAr ? item.nameAr.split(' ')[0] : item.nameEn.split(' of ')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Feature Block */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch rounded-2xl bg-gradient-to-br ${activeItem.color} border border-amber-500/10 p-6 sm:p-8 relative`}
            id={`heritage-panel-${activeItem.id}`}
          >
            {/* Left: Beautiful Context Image */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl h-64 lg:h-auto min-h-[300px]">
              <img
                src={activeItem.image}
                alt={isAr ? activeItem.nameAr : activeItem.nameEn}
                className="w-full h-full object-cover object-center absolute inset-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/10 to-transparent" />
              
              {/* Region overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 backdrop-blur-sm border border-amber-500/20 rounded-lg p-3 sm:p-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-amber-300 uppercase tracking-widest font-medium">
                    {isAr ? 'المنطقة الجغرافية' : 'Geographic Origin'}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-teal-400" />
                    <span>{isAr ? activeItem.regionAr : activeItem.regionEn}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Detailed text & Scent profile specs */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-serif font-extrabold text-white mb-2">
                  {isAr ? activeItem.nameAr : activeItem.nameEn}
                </h3>
                
                {/* Subtitle */}
                <p className="text-amber-300 text-xs sm:text-sm tracking-wider font-semibold uppercase mb-4">
                  {isAr ? activeItem.regionAr : activeItem.regionEn}
                </p>

                {/* Main description */}
                <p className="text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-6">
                  {isAr ? activeItem.descriptionAr : activeItem.descriptionEn}
                </p>

                {/* Cultural Narrative Box */}
                <div className="bg-zinc-950/60 rounded-xl p-4 border border-zinc-800 relative">
                  <span className="absolute -top-3 left-4 bg-zinc-900 px-2 text-xs font-semibold text-teal-400 border border-zinc-800 rounded-full">
                    {isAr ? 'العادات والتراث' : 'Heritage & Ritual'}
                  </span>
                  <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mt-1">
                    {isAr ? activeItem.culturalStoryAr : activeItem.culturalStoryEn}
                  </p>
                </div>
              </div>

              {/* Scent Spec Rows */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-amber-500/10 pt-6">
                <div>
                  <p className="text-[11px] text-amber-400 uppercase tracking-widest font-medium flex items-center gap-1 mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{isAr ? 'الملامح العطرية' : 'Olfactory Odor'}</span>
                  </p>
                  <p className="text-xs text-white">
                    {isAr ? activeItem.scentProfileAr : activeItem.scentProfileEn}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] text-teal-400 uppercase tracking-widest font-medium flex items-center gap-1 mb-1">
                    <Calendar className="w-3 h-3" />
                    <span>{isAr ? 'موسم الجني' : 'Harvest Season'}</span>
                  </p>
                  <p className="text-xs text-white">
                    {isAr ? activeItem.seasonAr : activeItem.seasonEn}
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
