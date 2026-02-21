import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

export default function Hero() {
  return (
    <section className="gradient-bg py-24 px-4 relative overflow-hidden" dir="rtl">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-pink-300/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider text-pink-600 uppercase bg-pink-100 rounded-full">
            مجموعة ربيع 2026 الجديدة
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">
            تألقي بأجمل <span className="text-pink-600">العبايات</span> <br />
            وأرقى لمسات التجميل
          </h1>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            تشكيلة فريدة تم اختيارها بعناية لتناسب ذوقك الرفيع، من أرقى دور الأزياء وأجود ماركات التجميل العالمية.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#sections"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-10 py-5 rounded-2xl text-xl font-bold hover:bg-black transition-all shadow-xl shadow-slate-200"
            >
              اكتشفي المجموعات
              <ArrowLeft size={24} />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#about"
              className="inline-flex items-center gap-2 bg-white text-slate-900 border-2 border-slate-100 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-slate-50 transition-all"
            >
              من نحن
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Image Showcase */}
      <div className="max-w-5xl mx-auto mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {[
          { id: 1, src: 'https://picsum.photos/seed/abaya1/400/600', delay: 0.1 },
          { id: 2, src: 'https://picsum.photos/seed/makeup1/400/600', delay: 0.2 },
          { id: 3, src: 'https://picsum.photos/seed/acc1/400/600', delay: 0.3 },
          { id: 4, src: 'https://picsum.photos/seed/abaya2/400/600', delay: 0.4 },
        ].map((img) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: img.delay, duration: 0.5 }}
            className="aspect-[2/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white"
          >
            <img 
              src={img.src} 
              alt="Showcase" 
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
