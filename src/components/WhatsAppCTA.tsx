import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppCTA() {
  return (
    <section className="bg-rose-50 py-20 px-4 mt-10" dir="rtl">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-3xl shadow-xl mb-8 text-rose-600">
            <MessageCircle size={40} />
          </div>
          <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6">هل لديكِ استفسار خاص؟</h3>
          <p className="text-xl text-slate-600 mb-10 font-medium leading-relaxed">
            فريق خدمة العملاء متواجد لمساعدتك في اختيار المقاس المناسب أو تنسيق إطلالتك عبر الواتساب مباشرة.
          </p>
          <motion.a 
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/9665XXXXXXXX" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-green-500 text-white px-12 py-5 rounded-[2rem] hover:bg-green-600 transition-all shadow-2xl shadow-green-200 text-xl font-black"
          >
            <MessageCircle size={28} />
            تحدثي معنا عبر واتساب
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
