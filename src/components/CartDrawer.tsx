import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, ShoppingBag, MessageCircle, HelpCircle, Truck, ShieldCheck, MapPin } from 'lucide-react';
import { CartItem, Language } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemoveItem: (index: number) => void;
  onUpdateQuantity: (index: number, newQty: number) => void;
  language: Language;
}

const MOROCCAN_CITIES = [
  { ar: 'الدار البيضاء', en: 'Casablanca' },
  { ar: 'الرباط', en: 'Rabat' },
  { ar: 'تمارة', en: 'Temara' },
  { ar: 'سلا', en: 'Sale' },
  { ar: 'مراكش', en: 'Marrakech' },
  { ar: 'طنجة', en: 'Tangier' },
  { ar: 'فاس', en: 'Fes' },
  { ar: 'مكناس', en: 'Meknes' },
  { ar: 'أكادير', en: 'Agadir' },
  { ar: 'وجدة', en: 'Oujda' },
  { ar: 'القنيطرة', en: 'Kenitra' },
  { ar: 'تطوان', en: 'Tetouan' },
  { ar: 'العيون', en: 'Laayoune' },
  { ar: 'الداخلة', en: 'Dakhla' },
  { ar: 'ورزازات', en: 'Ouarzazate' },
  { ar: 'العرائش', en: 'Larache' },
  { ar: 'آسفي', en: 'Safi' },
  { ar: 'الجديدة', en: 'El Jadida' },
  { ar: 'بني ملال', en: 'Beni Mellal' },
  { ar: 'الناظور', en: 'Nador' }
];

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemoveItem,
  onUpdateQuantity,
  language
}: CartDrawerProps) {
  const isAr = language === 'ar';

  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [customerCity, setCustomerCity] = useState<string>('');
  const [customerAddress, setCustomerAddress] = useState<string>('');
  const [errorMess, setErrorMess] = useState<string>('');

  if (!isOpen) return null;

  // Calculate Subtotal
  const subtotal = cartItems.reduce((acc, item) => {
    const unitPrice = item.selectedSize === 50 ? item.perfume.price50ml : item.perfume.price100ml;
    return acc + (unitPrice * item.quantity);
  }, 0);

  // Shipments are free in Morocco
  const shippingFee = 0;
  const netTotal = subtotal + shippingFee;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim() || !customerCity || !customerAddress.trim()) {
      setErrorMess(isAr ? 'عذراً، يرجى ملء كافة تفاصيل التوصيل لإعداد طلبك.' : 'Kindly fill in all delivery details to complete your order.');
      return;
    }

    setErrorMess('');

    // Generate Invoice Body Text with beautiful emoji formatting
    let billingText = '';
    
    if (isAr) {
      billingText = `مرحباً قصر العطور المغربية 🇲🇦✨👋
أود إرسال طلب شراء جديد لطلب العطور التالية:

🛍️ *تفاصيل الطلب:*
---------------------------
`;
      cartItems.forEach((item, idx) => {
        const itemPrice = item.selectedSize === 50 ? item.perfume.price50ml : item.perfume.price100ml;
        const engravedAddStr = item.customEngraving ? `\n   ├✍️ طلب حفر حراري: [ "${item.customEngraving}" ]` : '';
        
        billingText += `${idx+1}. عطر *${item.perfume.nameAr}*
   ├📏 الحجم: ${item.selectedSize} مل
   ├🔢 الكمية: ${item.quantity} زجاجة
   ├💰 السعر الإجمالي: ${itemPrice * item.quantity} د.م.${engravedAddStr}
---------------------------
`;
      });

      billingText += `
💵 *ملخص الحساب:*
- المجموع الفرعي: *${subtotal} د.م.*
- الشحن المنزلي: *مجااااني (0 د.م.)*
- الدفع عند الاستلام: *نعم (د.م. ${netTotal})*

🚚 *بيانات التوصيل والزبون:*
👤 الاسم المعني: *${customerName.trim()}*
📞 رقم الهاتف: *${customerPhone.trim()}*
📍 المدينة: *${customerCity}*
🏠 العنوان التفصيلي للمنزل: *${customerAddress.trim()}*

شكراً جزبلاً لكم، يرجى تأكيد استلام الطلبية والتوصيل في أقرب وقت!`;
    } else {
      billingText = `Hello Moroccan Perfumes Palace 🇲🇦✨👋
I would like to place a new order for the following Moroccan fragrances:

🛍️ *Order Details:*
---------------------------
`;
      cartItems.forEach((item, idx) => {
        const itemPrice = item.selectedSize === 50 ? item.perfume.price50ml : item.perfume.price100ml;
        const engravedAddStr = item.customEngraving ? `\n   ├✍️ Bottle Engraving: [ "${item.customEngraving}" ]` : '';
        
        billingText += `${idx+1}. *${item.perfume.nameEn}*
   ├📏 Size: ${item.selectedSize}ml
   ├🔢 Quantity: ${item.quantity} pc(s)
   ├💰 Product Total: ${itemPrice * item.quantity} DH${engravedAddStr}
---------------------------
`;
      });

      billingText += `
💵 *Account Invoice Summary:*
- Product Subtotal: *${subtotal} DH*
- Shipping Fee: *FREE Home Delivery (0 DH)*
- Cash on Delivery Net Total: *${netTotal} DH*

🚚 *Recipient & Shipping Details:*
👤 Full Name: *${customerName.trim()}*
📞 Active Phone: *${customerPhone.trim()}*
📍 Shipping City: *${customerCity}*
🏠 Delivery Address: *${customerAddress.trim()}*

Thank you! Please confirm receipt of order and shipping details.`;
    }

    const encodedText = encodeURIComponent(billingText);
    const whatsappLink = `https://wa.me/212763819834?text=${encodedText}`;
    
    // Redirect customer
    window.open(whatsappLink, '_blank');
  };

  return (
    <div className="relative z-50" id="cart-drawer-container">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-[2px] transition-opacity" 
      />

      {/* Floating Panel (Standard clean responsive code LTR/RTL matched) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          className="w-screen max-w-md bg-zinc-950 border-l border-amber-500/10 text-right flex flex-col justify-between shadow-2xl relative"
        >
          
          {/* Header */}
          <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-zinc-900 border border-zinc-850 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              id="cart-drawer-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
            
            <h3 className="text-xl font-serif font-black text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <span>{isAr ? 'حقيبة المشتريات والطلبات' : 'My Shopping Basket'}</span>
              <span className="text-zinc-550 text-xs">({cartItems.length})</span>
            </h3>
          </div>

          {/* Cart item listing + checkout info */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {cartItems.length === 0 ? (
              <div className="text-center py-20 flex flex-col items-center justify-center space-y-4">
                <div className="p-4 bg-zinc-900 rounded-full border border-zinc-800 text-zinc-650 animate-pulse">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <p className="text-zinc-500 text-sm font-medium">
                  {isAr ? 'حقيبة التسوق فارغة تماماً، تصفح واطلب عطرك!' : 'Your shopping bag is currently empty.'}
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2 hover:bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/20 rounded-full transition-colors cursor-pointer"
                >
                  {isAr ? 'تصفح قائمة الكتالوج' : 'Start Shopping'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item, index) => {
                  const unitPrice = item.selectedSize === 50 ? item.perfume.price50ml : item.perfume.price100ml;
                  return (
                    <div 
                      key={index}
                      className="flex items-start gap-4 p-3 bg-zinc-900/60 rounded-xl border border-zinc-900"
                      id={`cart-item-${index}`}
                    >
                      {/* Thumbnail */}
                      <div className="aspect-square w-16 rounded-lg bg-zinc-950 overflow-hidden shrink-0 border border-zinc-950">
                        <img 
                          src={item.perfume.images[0]} 
                          alt="" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Title price details */}
                      <div className="flex-1 min-w-0 text-right">
                        <h4 className="text-sm font-bold text-white truncate">
                          {isAr ? item.perfume.nameAr : item.perfume.nameEn}
                        </h4>
                        
                        <p className="text-[10px] text-zinc-500 font-medium">
                          {item.selectedSize}{isAr ? 'مل' : 'ml'} | {unitPrice * item.quantity} {isAr ? 'د.م.' : 'DH'}
                        </p>

                        {/* Engraved details if any */}
                        {item.customEngraving && (
                          <p className="text-[10px] text-amber-400 bg-amber-500/5 py-0.5 px-1.5 rounded inline-block mt-1 font-mono">
                            ✍️ {isAr ? 'حفر:' : 'Engrave:'} "{item.customEngraving}"
                          </p>
                        )}

                        {/* Quantity adjust */}
                        <div className="flex items-center justify-between mt-2.5">
                          {/* Trash count */}
                          <button
                            onClick={() => onRemoveItem(index)}
                            className="p-1 rounded text-zinc-550 hover:text-red-500 hover:bg-red-500/5 transition-colors cursor-pointer"
                            title={isAr ? 'إزالة السلعة' : 'Remove item'}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          <div className="flex items-center gap-1.5 bg-zinc-950 px-2 py-0.5 rounded border border-zinc-905">
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="text-zinc-400 hover:text-white px-1 disabled:opacity-30 disabled:pointer-events-none text-xs font-bold font-serif"
                            >
                              -
                            </button>
                            <span className="text-zinc-200 text-xs font-bold px-1.5 font-mono">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                              className="text-zinc-400 hover:text-white px-1 text-xs font-bold font-serif"
                            >
                              +
                            </button>
                          </div>
                        </div>

                      </div>
                    </div>
                  );
                })}

                {/* Account details and Delivery form */}
                <form onSubmit={handleCheckout} className="border-t border-zinc-900 pt-6 mt-6 text-right space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-amber-300 flex items-center justify-end gap-1 mb-2">
                    <span>{isAr ? 'بيانات التوصيل (خاص بالمغرب)' : 'Morocco Shipping Address Form'}</span>
                    <MapPin className="w-3.5 h-3.5" />
                  </h4>

                  {/* Recipient Name */}
                  <div>
                    <label className="block text-[11px] text-zinc-450 mb-1 font-medium">
                      {isAr ? 'الاسم الكامل للمستلم *' : 'Recipient Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isAr ? 'مثال: فاطمة الزهراء العمراني' : 'e.g. Fatima-Zahra El Alami'}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4.5 py-2.5 text-xs text-right text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  {/* Phone number */}
                  <div>
                    <label className="block text-[11px] text-zinc-450 mb-1 font-medium">
                      {isAr ? 'رقم الهاتف (الواتساب للتواصل) *' : 'Active Phone (WhatsApp Preferred) *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={isAr ? 'مثال: 0763819834' : 'e.g. 0763819834'}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4.5 py-2.5 text-xs text-right text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>

                  {/* Moroccan Cities select selection list */}
                  <div>
                    <label className="block text-[11px] text-zinc-450 mb-1 font-medium">
                      {isAr ? 'المدينة (الشحن متوفر لجميع مدن المغرب) *' : 'Delivery City (All-Morocco Shipping) *'}
                    </label>
                    <select
                      required
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-right text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 cursor-pointer"
                    >
                      <option value="">-- {isAr ? 'اختر مدينتك' : 'Select delivery city'} --</option>
                      {MOROCCAN_CITIES.map((city) => (
                        <option key={city.en} value={isAr ? city.ar : city.en}>
                          {isAr ? city.ar : city.en}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Shipping Address detail */}
                  <div>
                    <label className="block text-[11px] text-zinc-450 mb-1 font-medium">
                      {isAr ? 'عنوان المنزل بالتفصيل *' : 'Detailed Household Street Address *'}
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      placeholder={isAr ? 'رقم الدار، إسم الزقاق، الحي أو الإقامة...' : 'e.g. Appt 4, Building B, Al-Izdihar quartier, Casa...'}
                      className="w-full bg-zinc-950 border border-zinc-850 rounded-xl px-4.5 py-2.5 text-xs text-right text-white focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 resize-none font-light"
                    />
                  </div>

                  {/* Guarantee flags */}
                  <div className="bg-zinc-950 border border-zinc-900 rounded-xl p-3 text-[10px] text-zinc-500 space-y-1.5">
                    <p className="flex items-center justify-end gap-1.5">
                      <span>{isAr ? '✓ خدمة الدفع عند الاستلام بعد تفحص الطرد' : '✓ Cash on Delivery payment (inspection before paying)'}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
                    </p>
                    <p className="flex items-center justify-end gap-1.5 font-semibold text-emerald-400">
                      <span>{isAr ? '✓ شحن مجاني وسريع في غضون 24-48 ساعة' : '✓ Standard Free home shipping within 24-48h'}</span>
                      <Truck className="w-3.5 h-3.5 text-emerald-400" />
                    </p>
                  </div>

                  {errorMess && (
                    <p className="text-xs text-red-400 bg-red-500/5 p-2 rounded-lg border border-red-500/10 text-center font-medium">
                      {errorMess}
                    </p>
                  )}

                  {/* Submit trigger button */}
                  <button
                    type="submit"
                    className="w-full py-4.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-extrabold text-sm shadow-xl shadow-green-950/20 active:scale-97 transition-all flex items-center justify-center gap-2 cursor-pointer mt-4"
                    id="submit-whatsapp-cart-btn"
                  >
                    <MessageCircle className="w-4.5 h-4.5 stroke-[2.5]" />
                    <span>{isAr ? 'إرسال الفاتورة والطلب عبر الواتساب' : 'Checkout & Send Order directly via WhatsApp'}</span>
                  </button>
                </form>
              </div>
            )}

          </div>

          {/* Sticky Billing Totals */}
          {cartItems.length > 0 && (
            <div className="p-6 border-t border-zinc-900 bg-zinc-950 text-right">
              <div className="space-y-1.5 text-xs mb-4">
                <div className="flex justify-between text-zinc-400">
                  <div className="font-serif">
                    <span className="font-bold">{subtotal} </span>
                    <span className="font-sans text-[10px]">{isAr ? 'د.م.' : 'DH'}</span>
                  </div>
                  <span>{isAr ? 'المجموع الفرعيالعطور:' : 'Products Subtotal:'}</span>
                </div>
                
                <div className="flex justify-between text-zinc-400">
                  <span className="text-emerald-400 font-bold uppercase">{isAr ? 'مجااااني' : 'FREE'}</span>
                  <span>{isAr ? 'رسوم التوصيل المنزلي:' : 'Home Delivery Fee:'}</span>
                </div>

                <div className="flex justify-between text-base font-serif font-black text-amber-300 border-t border-zinc-900 pt-2 mt-4">
                  <div>
                    <span className="text-xl font-serif font-black">{netTotal} </span>
                    <span className="text-xs font-sans font-medium text-zinc-400">{isAr ? 'د.م.' : 'DH'}</span>
                  </div>
                  <span className="font-sans text-sm font-semibold">{isAr ? 'المجموع المستحق الكلي:' : 'Total Cash On Delivery:'}</span>
                </div>
              </div>
            </div>
          )}

        </motion.div>
      </div>

    </div>
  );
}
