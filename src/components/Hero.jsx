import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ✍️ مصفوفة الرسائل - كل رسالة مستقلة بذاتها
const MESSAGES = [
  `عيد ميلاد اجمل حاجه حصلت ليا كل سنه وانت معايا وكل سنه وانت فرحتي وجنتي وعشقي وملجئي ونن عيني وروحي وقلبي وكل الحلو الل ليا اصلا وكل سنه وانت اجمل صدفه واجمل هدية ❤️🌎\nاجمل واحلى واحن واطيب سند ليا ربنا ميحرمنيش منك ابدا يااااارب وتفضل لاخر العمر معايا يا نن عيني انت 👑❤️ بحبك اوي ❤️✨`,
  "حبيت اعمل حاجه مختلفه ومميزة ليك واتمنا تعجبك وتفرحك وبجد انا مهما اتكلمت عنك مش هعرف أوفيك حقك عشان انت حقيقي تستاهل كل الحلو والخير الل ف الدنيا يا دنيتي كلها",
  "انت بجد عرفت تخليني احبك من غير اى حاجه كنت راجل جدع وطيب معايا وديما كنت بلاقيك معايا وقت ماابقا عايزاك ف حقيقي وجودك فارق معايا اوي ومش مستعدة اخسرك خالص ربنا يجمعني بيك عل خير يارب يااجمل حاجه حصلت ليا يا جنتي عل الأرض ❤️✨",
  "عيد ميلادك الل مولود فى الل جيت ونورت الدنيا كلها ❤️😍 1/1/1992 ❤️👑",
  "عيد ميلاد الحكومه بقا 😂❤️ 3/1/1992 ❤️",
  "عقبال ما نحتفل بيه ف بيتنا بقا ❤️😘",
  "كنت بتمنا ديما حد احن مني عليا ولقيتك انت احن مني عليا حرفيا مش ببالغ انت عندى اغلي الناس ومش عايزة غيرك اصلا ❤️",
  "يوم ما سمعتني اغنيه اه لو تعرف يوم التلميحات بقا 2/9/2026"
];

const Hero = ({ onNext }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const currentMessage = MESSAGES[currentIndex];
  const isLastMessage = currentIndex === MESSAGES.length - 1;

  // تأثير آلة الكاتبة لكل رسالة على حدة
  useEffect(() => {
    let charIndex = 0;
    setDisplayedText("");
    setIsTyping(true);

    const interval = setInterval(() => {
      if (charIndex < currentMessage.length) {
        setDisplayedText(currentMessage.slice(0, charIndex + 1));
        charIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, [currentIndex, currentMessage]);

  // دالة تخطي الكتابة السريعة لو المستخدم ضغط على النص
  const handleSkipTyping = () => {
    if (isTyping) {
      setDisplayedText(currentMessage);
      setIsTyping(false);
    }
  };

  // الانتقال للرسالة التالية أو الصفحة التالية
  const handleNextStep = () => {
    if (!isLastMessage) {
      setCurrentIndex((prev) => prev + 1);
    } else if (onNext) {
      onNext();
    }
  };

  // الرجوع للرسالة السابقة
  const handlePrevStep = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#1a0007] flex items-center justify-center overflow-hidden font-sans select-none p-4" dir="rtl">
      
      {/* 1. إضاءات الخلفية الساحرة */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-[400px] h-[400px] bg-pink-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-10 -left-20 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[130px] pointer-events-none" />

      {/* 2. خلفية القلوب المتألقة والمتحركة */}
      <div className="absolute inset-0 opacity-40 pointer-events-none overflow-hidden">
        {[...Array(25)].map((_, i) => {
          const duration = Math.random() * 6 + 7;
          const delay = Math.random() * 5;
          const size = Math.random() * 18 + 12;
          const left = Math.random() * 100;

          return (
            <motion.div
              key={i}
              initial={{ y: "105vh", x: 0, opacity: 0, scale: 0.5 }}
              animate={{ 
                y: "-10vh", 
                x: [0, 20, -20, 0],
                opacity: [0, 0.9, 0.9, 0],
                scale: [0.5, 1, 0.8, 0.5]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut",
              }}
              className="absolute text-pink-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]"
              style={{
                left: `${left}%`,
                fontSize: `${size}px`,
              }}
            >
              ♥
            </motion.div>
          );
        })}
      </div>

      {/* 3. الكارت الزجاجي الرئيسي الفاخر */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[460px] bg-gradient-to-b from-white/10 via-white/5 to-black/40 backdrop-blur-3xl border border-white/20 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] p-7 md:p-10 flex flex-col items-center justify-between min-h-[560px] overflow-hidden"
      >
        {/* توهج علوي فاخر */}
        <div className="absolute -top-20 inset-x-0 h-40 bg-gradient-to-b from-rose-500/30 to-transparent blur-2xl pointer-events-none" />

        {/* شريط التقدم العلوي (مؤشرات الرسائل) */}
        <div className="w-full flex items-center justify-center gap-2 mb-4 z-10">
          {MESSAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`رسالة ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? "w-8 bg-rose-500 shadow-[0_0_10px_#f43f5e]" 
                  : idx < currentIndex 
                    ? "w-3 bg-rose-400/60" 
                    : "w-2 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* أيقونة قلب نبض جوهرية + عداد الرسائل */}
        <div className="relative my-2 flex flex-col items-center">
          <div className="relative">
            <motion.div 
              animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full bg-rose-500 blur-xl"
            />
            
            <motion.div 
              key={currentIndex}
              initial={{ scale: 0.8, rotate: -10 }}
              animate={{ scale: [1, 1.08, 1], rotate: 0 }}
              transition={{ duration: 0.6 }}
              className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-600 via-pink-500 to-rose-400 p-[1px] shadow-[0_0_30px_rgba(244,63,94,0.5)] flex items-center justify-center backdrop-blur-md"
            >
              <div className="w-full h-full bg-[#1e0208]/85 rounded-[15px] flex items-center justify-center">
                <svg 
                  className="w-8 h-8 text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)]" 
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
            </motion.div>
          </div>
          
          <span className="mt-3 text-xs text-rose-300/70 font-medium tracking-widest">
            رسالة {currentIndex + 1} من {MESSAGES.length}
          </span>
        </div>

        {/* منطقة عرض النص مع أنيميشن الانتقال بين الرسائل */}
        <div 
          onClick={handleSkipTyping}
          title={isTyping ? "اضغط لإظهار النص كاملاً" : ""}
          className="w-full text-center my-auto px-2 py-4 min-h-[180px] flex items-center justify-center cursor-pointer"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-white text-lg md:text-xl font-light leading-relaxed tracking-wide whitespace-pre-line text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.7)]"
            >
              {displayedText}
              <span className="inline-block w-1 h-5 mr-1 bg-rose-400 rounded-full animate-pulse align-middle shadow-[0_0_10px_#f43f5e]" />
            </motion.p>
          </AnimatePresence>
        </div>

        {/* أزرار التحكم (السابق / التالي) */}
        <div className="w-full flex items-center justify-center gap-3 mt-4">
          {currentIndex > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrevStep}
              className="px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white/80 font-medium text-sm border border-white/15 transition-all duration-300"
            >
              السابق
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.03, boxShadow: "0 0 35px rgba(244,63,94,0.6)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleNextStep}
            className="flex-1 max-w-[220px] px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-600 via-pink-600 to-rose-500 text-white font-medium text-sm tracking-wider shadow-[0_10px_30px_rgba(244,63,94,0.3)] border border-pink-400/30 transition-all duration-300"
          >
            {isLastMessage ? "دخول للمفاجأة ♥" : "الرسالة التالية ♥"}
          </motion.button>
        </div>

      </motion.div>

    </div>
  );
};

export default Hero;