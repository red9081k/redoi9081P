import { useState, FormEvent } from 'react';
import { MessageCircle, HelpCircle, Truck, RefreshCw, Sparkles, Send, ShieldCheck, ChevronDown, PhoneCall } from 'lucide-react';
import { Language } from '../types';

interface ContactSectionProps {
  language: Language;
}

export default function ContactSection({ language }: ContactSectionProps) {
  const isAr = language === 'ar';
  
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [messageSubject, setMessageSubject] = useState<string>('order_inquiry');
  const [userMsgArText, setUserMsgArText] = useState<string>('');

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  // Handles custom quick question send on WhatsApp
  const handleSupportSend = (e: FormEvent) => {
    e.preventDefault();
    if (!userMsgArText.trim()) return;

    let subMsg = '';
    if (messageSubject === 'order_inquiry') {
      subMsg = isAr ? 'استفسار عن طلبية عطر 🛍️' : 'Order & Availability Inquiry';
    } else if (messageSubject === 'gift_pack') {
      subMsg = isAr ? 'عروض الهدايا والعلب المخصصة 🎁' : 'Custom Gift Packaging Packs';
    } else if (messageSubject === 'custom_order') {
      subMsg = isAr ? 'سؤال عن الحفر بالليزر على الزجاج ✍️' : 'Laser Engraving Details';
    } else {
      subMsg = isAr ? 'سؤال عام 💡' : 'General Question';
    }

    const compiledText = isAr 
      ? `مرحباً قصر العطور المغربية 👋
عندي استفسار بخصوص: *${subMsg}*

السؤال:
"${userMsgArText.trim()}"

أرجو الرد عند توفركم، شكراً لكم!`
      : `Hello Moroccan Perfumes Palace 👋
I have an inquiry regarding: *${subMsg}*

My Question:
"${userMsgArText.trim()}"

Kindly reply when active. Thank you!`;

    const encoded = encodeURIComponent(compiledText);
    window.open(`https://wa.me/212763819834?text=${encoded}`, '_blank');
    setUserMsgArText('');
  };

  const faqData = [
    {
      qAr: 'كيف يمكنني شراء العطور؟ وما هي طريقة الدفع؟',
      qEn: 'How can I buy? What is the payment method?',
      aAr: 'الأمر غاية في البساطة! تصفح عطورنا، اختر الحجم المفضل (50 مل أو 100 مل)، وأضفهم للحقيبة. عند الضغط على "إرسال الطلب عبر الواتساب"، سيقوم موقعنا بتنظيم فاتورتك وبياناتك وإرسالها مباشرة إلى رقم الواتساب الخاص بالمتجر لمعالجة الشحن مجاناً. الدفع يكون نقداً عند الاستلام بعد تسلم وفحص عطرك.',
      aEn: 'Very simple! Browse our scents, select your size (50ml or 100ml) and click "Add to bag". Once you press "Send Order via WhatsApp", our application compiles an itemized elegant invoice and automatically forwards it directly to our manager’s WhatsApp. Payment is made entirely in cash upon delivery at your doorstep, after inspecting your package.'
    },
    {
      qAr: 'كم يستغرق الشحن والوصول؟ وهل الشحن مجاني؟',
      qEn: 'How long does shipping take? Is it really free?',
      aAr: 'نعم! الشحن مجاني بالكامل إلى جميع مدن المغرب بدون أي رسوم إضافية. التوصيل في الدار البيضاء، سلا، والرباط يستغرق عادة نفس اليوم أو أقل من 24 ساعة. باقي المدن المغربية الكبرى (مراكش، طنجة، أكادير، فاس، وجدة، إلخ) يتم في غضون 24-48 ساعة عبر موزعينا السريعين أو البريد السريع.',
      aEn: 'Yes! Shipping is 100% free across all cities in Morocco. Delivery in central hubs like Casablanca, Sale, and Rabat takes less than 24 hours. Other cities (Marrakech, Tangier, Agadir, Fes, Oujda, etc.) are fulfilled within 24 to 48 hours.'
    },
    {
      qAr: 'ما هي ميزة حفر الأسماء المخصصة بالليزر؟',
      qEn: 'What is the custom laser glass engraving service?',
      aAr: 'قصر العطور يقدم لزبنائه الكرام خدمة حفر الأسماء والتواريخ والتهاني بالليزر بدقة بالغة على زجاجة العطر مجاناً! هذا الخيار يجعل من عطرك تحفة فنية مخصصة لك، أو هدية قيمة لا تُنسى تقدمها لمن تحب. ما عليك سوى التعبير عن ذلك بكتابة الإسم المطلوب في خانة الحفر بصفحة العطر.',
      aEn: 'Moroccan Perfumes Palace is proud to offer complimentary laser-precision bottle engraving. You can carve a name, a special registry date, or initials on the glass bottle, transforming the fragrance into a bespoke keepsake or an unforgettable luxury gift.'
    },
    {
      qAr: 'هل العطور والمستخلصات أصلية ومضمونة؟',
      qEn: 'Are the fragrances original and botanical?',
      aAr: 'عطورنا مستلهمة كلياً من عبق المغرب وتصنع بفخر بمقاييس فاخرة مستخلصة من زيوت نباتية أصلية مقطرة في النحاس؛ كالورد الجوري بقلعة مكونة ونيرولي الخميسات وأرز جبال الأطلس المتوسط. نضمن لكم ثباتاً ممتازاً يتعدى 24 ساعة وفوحاناً راقياً يرضيكم.',
      aEn: 'Our fragrances are original, premium extracts sourced from organic Moroccan rose absolute, cedar saps, and orange blossoms distilled in copper vessels. We guarantee excellent performance with longevity exceeding 24 hours.'
    }
  ];

  return (
    <section className="bg-zinc-950 py-20 border-t border-zinc-900" id="contact-faq-section border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Guarantees row banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 text-right">
            <div className="inline-flex p-3 rounded-xl bg-amber-500/10 text-amber-300 mb-4 border border-amber-500/10">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">{isAr ? 'شحن منزلي مجاني لكافة المغرب' : 'Free Home Shipping in Morocco'}</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {isAr ? 'نوصل طلبك مجاناً وبسرعة فائقة لجميع مدن وقرى المملكة في غضون 24-48 ساعة، والدفع نقداً عند تأكيد الاستلام.' : 'Free courier delivery at home anywhere in Morocco in 24-48 hours. Cash payment on receipt.'}
            </p>
          </div>

          <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 text-right">
            <div className="inline-flex p-3 rounded-xl bg-teal-500/10 text-teal-300 mb-4 border border-teal-500/10">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">{isAr ? 'ضمان الرضا والجودة الكاملة' : 'Satisfaction & Longevity Guarantee'}</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {isAr ? 'نلتزم بأعلى معايير النقاء والثبات العطري والزيوت الأصلية المستقطرة. تفحص طردك بكل راحة قبل إعطاء ثمن العطر للموزع.' : 'We commit to strict standards of botanical sillage. You check your package before paying the courier cash.'}
            </p>
          </div>

          <div className="bg-zinc-900/40 p-6 rounded-2xl border border-zinc-900 text-right">
            <div className="inline-flex p-3 rounded-xl bg-pink-500/10 text-pink-300 mb-4 border border-pink-500/10">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white mb-2">{isAr ? 'حفر بالليزر وإكسسوارات مجانية' : 'Complementary Gift Services'}</h4>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {isAr ? 'مستعدون لتغليف علبك كهدية فخمة للغاية وحفر الإسم المطلوب ليزرياً مجاناً، لنعاونك على صنع ذكريات طيبة وخالدة.' : 'Complimentary luxury holiday wrap, personalized ribbon card, and bespoke bottle engraving for memorable gifting.'}
            </p>
          </div>

        </div>

        {/* Two Columns Grid: FAQ / Live WhatsApp Support Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Support WhatsApp box column (5 cols) */}
          <div className="lg:col-span-5 text-right">
            
            <div className="bg-zinc-900 border border-emerald-500/10 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
              {/* Subtle top green glow bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-emerald-500"></div>
              
              {/* Profile Card Header */}
              <div className="flex items-center justify-end gap-3.5 mb-6">
                <div className="text-right">
                  <h5 className="text-base font-bold text-white">{isAr ? 'الخدمة والطلبات المباشرة' : 'Direct Orders Desk'}</h5>
                  <span className="text-[10px] text-emerald-400 flex items-center justify-end gap-1 font-semibold">
                    <span>{isAr ? '● متصل ومستعد الآن' : '● Online & Ready to help'}</span>
                  </span>
                </div>
                
                {/* Operator circle avatar */}
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 shadow shadow-emerald-500 flex items-center justify-center text-white text-lg font-black font-serif">
                    M
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-zinc-900 rounded-full animate-ping"></span>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-400 border-2 border-zinc-900 rounded-full"></span>
                </div>
              </div>

              {/* Slogan */}
              <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed mb-6 font-light">
                {isAr 
                  ? 'يرحب بكم فريق قصر العطور المغربية! يسعدنا تلقي استفساراتكم بخصوص تتبع الشحنات، أو تصميم الهدايا حسب الطلب، أو إجراء مشتريات مخصصة عبر رقم الواتساب الرسمي لدينا:'
                  : 'Welcome! Our concierge desk is here to process customized requests, corporate hampers, bottle engravings, or live delivery status inquiries. Message us directly on WhatsApp:'}
              </p>

              {/* Large highlighted phone card */}
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 mb-6 flex flex-col items-center justify-center space-y-2">
                <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">{isAr ? 'رقم الواتساب المباشر' : 'Official WhatsApp Line'}</span>
                
                <a 
                  href="https://wa.me/212763819834" 
                  target="_blank" 
                  className="text-lg sm:text-2xl font-black text-amber-300 font-mono tracking-wider flex items-center gap-2 hover:text-amber-200 transition-colors"
                >
                  <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 fill-green-500" />
                  <span>+212 763-819834</span>
                </a>
                
                <span className="text-[10px] text-zinc-400">{isAr ? '(اضغط على الرقم للمراسلة المباشرة)' : '(Click number to start a live chat)'}</span>
              </div>

              {/* Action query form */}
              <form onSubmit={handleSupportSend} className="space-y-4">
                
                {/* Subject dropdown info */}
                <div>
                  <label className="block text-[10px] text-zinc-550 mb-1 font-semibold">{isAr ? 'موضوع السؤال والاستفسار *' : 'Inquiry Category *'}</label>
                  <select 
                    value={messageSubject}
                    onChange={(e) => setMessageSubject(e.target.value)}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-right text-white focus:outline-none focus:border-emerald-500"
                  >
                    <option value="order_inquiry">{isAr ? 'استفسار عن عطر أو طلبية عادية' : 'Scent / Order Inquiry'}</option>
                    <option value="gift_pack">{isAr ? 'تغليف هدايا وفواتير العرائس' : 'Luxury Gift hampers / Bridal'}</option>
                    <option value="custom_order">{isAr ? 'سؤال عن الحفر بالليزر المخصص' : 'Custom Bottle Engraving question'}</option>
                    <option value="other">{isAr ? 'قضايا ومواضيع أخرى' : 'Other inquiries'}</option>
                  </select>
                </div>

                {/* Question area */}
                <div>
                  <label className="block text-[10px] text-zinc-550 mb-1 font-semibold">{isAr ? 'اكتب سؤالك بوضوح هنا *' : 'Write your draft message here *'}</label>
                  <textarea
                    required
                    rows={3}
                    value={userMsgArText}
                    onChange={(e) => setUserMsgArText(e.target.value)}
                    placeholder={isAr ? 'مثال: السلام عليكم، هل يتوفر عطر عود السلطان بخصم إذا طلبت زجاجتين؟...' : 'e.g. Do you ship customizable sets to Marrakech...?'}
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-right text-white focus:outline-none focus:border-emerald-500 resize-none font-light"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg active:scale-97 transition-all"
                  id="send-support-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إرسال السؤال على الواتساب' : 'Open WhatsApp Chat'}</span>
                </button>

              </form>

            </div>

          </div>

          {/* FAQs column (7 cols) */}
          <div className="lg:col-span-7 text-right">
            <h3 className="text-2xl font-serif font-bold text-white mb-2 flex items-center justify-end gap-2">
              <span>{isAr ? 'الأسئلة المتكررة لزوار الموقع' : 'Frequently Asked Questions'}</span>
              <HelpCircle className="w-5 h-5 text-amber-300" />
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm mb-8">
              {isAr ? 'تعرف على إجابات سريعة وواضحة ترتبط بضمانات العطور، وكيفية التوصيل المنزلي، وطلب الهدايا.' : 'Quick answers to common questions regarding ordering, engraving custom names, shipping timelines, and quality guarantees.'}
            </p>

            <div className="space-y-4">
              {faqData.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div 
                    key={idx}
                    className="bg-zinc-900/60 rounded-2xl border border-zinc-900 overflow-hidden"
                  >
                    {/* Header trigger info */}
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-right p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none hover:bg-zinc-900 transition-colors"
                      id={`faq-btn-${idx}`}
                    >
                      <ChevronDown 
                        className={`w-4 h-4 text-zinc-400 shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-300' : ''}`} 
                      />
                      <span className={`text-sm sm:text-base font-bold text-right leading-snug ${isOpen ? 'text-amber-300' : 'text-zinc-200'}`}>
                        {isAr ? faq.qAr : faq.qEn}
                      </span>
                    </button>

                    {/* Collapsible Panel */}
                    <div 
                      className={`transition-all duration-300 ease-in-out px-5 sm:px-6 overflow-hidden ${
                        isOpen ? 'max-h-56 pb-5 sm:pb-6 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                      }`}
                    >
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light text-right border-t border-zinc-950 pt-4">
                        {isAr ? faq.aAr : faq.aEn}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
