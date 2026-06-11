import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    textAr: 'أين تجد نفسك مستمتعاً ومسترخياً أكثر في المغرب؟',
    textEn: 'Where do you find yourself most relaxed and inspired in Morocco?',
    options: [
      {
        id: 'wood-incense',
        textAr: 'بين الأقواس الخشبية العتيقة في فاس ومحلات البخور العطرة',
        textEn: 'Among Fes’s ancient carved wooden arches and fragrant incense lanes',
        categoryMatch: ['oud']
      },
      {
        id: 'orange-groves',
        textAr: 'في بستان دافيد تحت ظلال أشجار البرتقال المزهرة في الربيع',
        textEn: 'In a warm valley under blossoming Moroccan orange groves in spring',
        categoryMatch: ['citrus']
      },
      {
        id: 'rose-valley',
        textAr: 'بين مزارع جوري قلعة مكونة الوردية في جبال الأطلس الكبير',
        textEn: 'Surrounded by blooming pink rose valleys of Kelaat M’gouna',
        categoryMatch: ['rose']
      },
      {
        id: 'desert-camp',
        textAr: 'في مخيم دافئ بمرزوكة فوق الكثبان الصحراوية الدافئة تحت النجوم',
        textEn: 'At a cozy camp in Merzouga, on warm desert dunes under starry skies',
        categoryMatch: ['amber']
      }
    ]
  },
  {
    id: 2,
    textAr: 'ما هي الأجواء المفضلة لديك عند وضع العطر؟',
    textEn: 'What is your preferred setting for applying this fragrance?',
    options: [
      {
        id: 'royal-feast',
        textAr: 'حضور مناسبة مغربية فخمة، قفطان مطرز وأجواء منبهرة بالعرائس',
        textEn: 'Attending a luxury Moroccan wedding or festive evening in full attire',
        categoryMatch: ['oud', 'amber']
      },
      {
        id: 'mint-tea-morning',
        textAr: 'في صباح هادئ ومشرق، مع شرب شاي النعناع العطر على شرفة الرياض',
        textEn: 'On a sunny morning, relaxing with mint tea on a Riad terrace',
        categoryMatch: ['citrus']
      },
      {
        id: 'riad-candlelight',
        textAr: 'في عشاء رومانسي هادئ بضوء الشموع وسط فناء رياض أندلسي أثري',
        textEn: 'During a candlelit romantic dinner in the patio of an ancient Riad',
        categoryMatch: ['rose', 'amber']
      },
      {
        id: 'hammam-refresh',
        textAr: 'بعد جلسة حمام مغربي تقليدي ساخن للشعور بالراحة والنظافة التامة',
        textEn: 'After a traditional Moroccan Hammam, feeling perfectly clean and calm',
        categoryMatch: ['citrus', 'rose']
      }
    ]
  },
  {
    id: 3,
    textAr: 'كيف تصف طابع حضورك الأنسب أمام الناس؟',
    textEn: 'How would you describe the perfect impression you’d like to leave?',
    options: [
      {
        id: 'noble-mysterious',
        textAr: 'شخصية قيادية، أصيلة ومحاطة بالغموض المهيب والفخامة لافتة للنظر',
        textEn: 'Noble, authoritative, authentic, and surrounded by majestic luxury',
        categoryMatch: ['oud']
      },
      {
        id: 'bright-optimistic',
        textAr: 'شخصية مشرقة وحيوية، تبعث البهجة والانتعاش والجاذبية المعاصرة',
        textEn: 'Bright, energetic, sparkling, spreading joy and contemporary breeze',
        categoryMatch: ['citrus']
      },
      {
        id: 'velvety-romantic',
        textAr: 'شخصية رومانسية، حنونة ولطيفة جداً، تحب النعومة والنقاء الطبيعي',
        textEn: 'Warm heart, deeply romantic, loving soft floral waves and natural purities',
        categoryMatch: ['rose']
      },
      {
        id: 'cozy-hospitable',
        textAr: 'شخصية دافئة ومرحبة بالضيوف، مغمورة بنعومة البودرة والكريمة الحارة',
        textEn: 'Cozy, hospitable and warm, wrapped in creamy amber and exotic spices',
        categoryMatch: ['amber']
      }
    ]
  }
];
