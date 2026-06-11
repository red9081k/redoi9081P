import { useState, FormEvent } from 'react';
import { Star, MessageSquarePlus, MessageSquare, Sparkles, UserPlus } from 'lucide-react';
import { Review, Language } from '../types';
import { REVIEWS } from '../data/perfumes';

interface ReviewsSectionProps {
  language: Language;
}

export default function ReviewsSection({ language }: ReviewsSectionProps) {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showAddReview, setShowAddReview] = useState<boolean>(false);
  const [newName, setNewName] = useState<string>('');
  const [newCity, setNewCity] = useState<string>('');
  const [newComment, setNewComment] = useState<string>('');
  const [newRating, setNewRating] = useState<number>(5);

  const isAr = language === 'ar';

  const handleSubmitReview = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim() || !newCity.trim()) return;

    const newRev: Review = {
      id: `rev-custom-${Date.now()}`,
      name: newName.trim(),
      cityAr: newCity.trim(),
      cityEn: newCity.trim(),
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
      commentAr: newComment.trim(),
      commentEn: newComment.trim(),
      avatarSeed: `cust-${Math.floor(Math.random() * 100)}`
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewName('');
    setNewCity('');
    setNewComment('');
    setNewRating(5);
    setShowAddReview(false);
  };

  return (
    <section className="bg-zinc-900 py-16 border-t border-amber-500/5" id="reviews-section">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Title */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 border-b border-zinc-950 pb-6 text-right">
          <button
            onClick={() => setShowAddReview(!showAddReview)}
            className="px-5 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 active:scale-97 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/10"
            id="add-review-trigger-btn"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>{isAr ? 'أضف تجربتك ورأيك معنا' : 'Write a Review'}</span>
          </button>
          
          <div className="text-right sm:text-right">
            <h3 className="text-2xl sm:text-3xl font-serif font-black text-white">
              {isAr ? 'آراء عُشاق روائعنا العميقة' : 'Scent Enthusiasts Reviews'}
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm mt-1">
              {isAr ? 'نعتز بثقتكم وسعداء بمشاركة تجاربكم الحية مع العطور' : 'Read original real testimonials from customers across Morocco.'}
            </p>
          </div>
        </div>

        {/* Add Review slide form */}
        {showAddReview && (
          <form 
            onSubmit={handleSubmitReview}
            className="mb-10 bg-zinc-950 border border-amber-500/20 p-5 rounded-2xl max-w-xl mx-auto space-y-4 text-right"
            id="add-review-form"
          >
            <h4 className="text-sm font-bold text-amber-300 flex items-center justify-end gap-1.5 border-b border-zinc-900 pb-2">
              <span>{isAr ? 'شاركنا برأيك وتجربتك العطرة' : 'Review our Moroccan Fragrances'}</span>
              <Sparkles className="w-3.5 h-3.5" />
            </h4>

            <div className="grid grid-cols-2 gap-3">
              {/* City */}
              <div>
                <label className="block text-[10px] text-zinc-500 mb-1">{isAr ? 'المدينة (مثل الدار البيضاء) *' : 'City (e.g. Marrakech) *'}</label>
                <input
                  type="text"
                  required
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder={isAr ? 'الرباط، فاس...' : 'Rabat, Tangier...'}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg px-3 py-2 text-right focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Name */}
              <div>
                <label className="block text-[10px] text-zinc-500 mb-1">{isAr ? 'الاسم بالكامل *' : 'Your name *'}</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={isAr ? 'مثال: محمد السعدي' : 'e.g. Yasmina'}
                  className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg px-3 py-2 text-right focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            {/* Stars rating selection */}
            <div className="flex items-center justify-end gap-3 py-1">
              <span className="text-[10px] text-zinc-500">{isAr ? 'التقييم لثبات العطر:' : 'Scent Rating Level:'}</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setNewRating(star)}
                    className="p-0.5 text-amber-400 hover:scale-115 transition-transform cursor-pointer"
                  >
                    <Star className={`w-5 h-5 ${star <= newRating ? 'fill-amber-400' : 'text-zinc-700'}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <label className="block text-[10px] text-zinc-500 mb-1">{isAr ? 'رأيك الشخصي بالعطر بكل أمانة *' : 'Detailed Testimonial *'}</label>
              <textarea
                required
                rows={3}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder={isAr ? 'كيف كانت الثبات؟ والفوحان؟ وهل أعجب المحيطين بك؟...' : 'Share details on sillage, longevity, packaging style, etc...'}
                className="w-full bg-zinc-900 border border-zinc-800 text-xs rounded-lg p-3 text-right focus:outline-none focus:border-amber-500 resize-none font-light"
              />
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowAddReview(false)}
                className="px-4 py-2 border border-zinc-800 hover:bg-zinc-900 text-zinc-400 rounded-lg text-xs font-semibold cursor-pointer"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-teal-500 text-black hover:bg-teal-400 font-extrabold rounded-lg text-xs cursor-pointer shadow"
              >
                {isAr ? 'نشر المراجعة الموقرة' : 'Publish Review'}
              </button>
            </div>

          </form>
        )}

        {/* Reviews Listing grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev) => (
            <div 
              key={rev.id}
              className="bg-zinc-950/80 rounded-2xl border border-zinc-90 w-full p-6 text-right flex flex-col justify-between"
              id={`review-box-${rev.id}`}
            >
              <div>
                
                {/* Header info (Avatar and rating stars) */}
                <div className="flex items-center justify-between mb-4">
                  {/* Rating */}
                  <div className="flex gap-0.5 text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-850'}`} />
                    ))}
                  </div>

                  {/* Avatar and Info */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <h5 className="text-sm font-bold text-white">{rev.name}</h5>
                      <span className="text-[10px] text-zinc-550 flex items-center justify-end gap-1">
                        <span>{isAr ? rev.cityAr : rev.cityEn}</span>
                      </span>
                    </div>
                    {/* Tiny initial avatar circle */}
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500/20 to-teal-500/20 border border-amber-500/20 text-amber-300 font-black flex items-center justify-center text-xs uppercase">
                      {rev.name.charAt(0)}
                    </div>
                  </div>

                </div>

                {/* Comment review */}
                <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed italic">
                  "{isAr ? rev.commentAr : rev.commentEn}"
                </p>

              </div>

              {/* Timestamp footer code */}
              <div className="text-[10px] text-zinc-600 mt-4 border-t border-zinc-900 pt-3">
                {rev.date}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
