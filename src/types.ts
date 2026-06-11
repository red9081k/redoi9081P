export type Language = 'ar' | 'en';

export type PerfumeCategory = 'oud' | 'amber' | 'rose' | 'citrus';

export interface Perfume {
  id: string;
  nameAr: string;
  nameEn: string;
  taglineAr: string;
  taglineEn: string;
  category: PerfumeCategory;
  price50ml: number;
  price100ml: number;
  images: string[];
  topNotesAr: string[];
  topNotesEn: string[];
  heartNotesAr: string[];
  heartNotesEn: string[];
  baseNotesAr: string[];
  baseNotesEn: string[];
  longevity: number; // 1-5 scale
  sillage: number; // 1-5 scale
  concentrationAr: string;
  concentrationEn: string;
  genderAr: string;
  genderEn: string;
  descriptionAr: string;
  descriptionEn: string;
  storyAr: string; // The poetic background of the fragrance
  storyEn: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  name: string;
  cityAr: string;
  cityEn: string;
  rating: number;
  date: string;
  commentAr: string;
  commentEn: string;
  perfumeId?: string;
  avatarSeed: string;
}

export interface CartItem {
  perfume: Perfume;
  selectedSize: 50 | 100;
  quantity: number;
  customEngraving?: string; // Opt-in premium perk of engraving names on bottles
}

export interface QuizQuestion {
  id: number;
  textAr: string;
  textEn: string;
  options: {
    id: string;
    textAr: string;
    textEn: string;
    categoryMatch: PerfumeCategory[];
    descriptionAr?: string;
    descriptionEn?: string;
  }[];
}

export interface HeritageIngredient {
  id: string;
  nameAr: string;
  nameEn: string;
  titleAr: string;
  titleEn: string;
  regionAr: string;
  regionEn: string;
  descriptionAr: string;
  descriptionEn: string;
  seasonAr: string;
  seasonEn: string;
  iconName: string;
  imageUrl: string;
}
