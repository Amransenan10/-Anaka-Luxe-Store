import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';

interface CategoryProps {
  title: string;
  description: string;
  image: string;
  color: string;
}

function CategoryCard({ title, description, image, color }: CategoryProps) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative overflow-hidden rounded-[2.5rem] shadow-xl bg-white border border-slate-100"
    >
      <div className={`h-96 overflow-hidden relative ${color}`}>
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-8 text-center">
        <h3 className="text-2xl font-bold mb-3 text-slate-900">{title}</h3>
        <p className="text-slate-500 mb-6 font-medium">{description}</p>
        <button className="inline-flex items-center gap-2 border-2 border-pink-600 text-pink-600 px-8 py-3 rounded-2xl font-bold group-hover:bg-pink-600 group-hover:text-white transition-all duration-300">
          عرض المزيد
          <ArrowLeft size={20} />
        </button>
      </div>
    </motion.div>
  );
}

export default function Categories() {
  const categories = [
    {
      title: 'قسم العبايات',
      description: 'تصاميم عصرية وكلاسيكية تناسب كل المناسبات',
      image: 'https://picsum.photos/seed/abaya_cat/600/800',
      color: 'bg-slate-100'
    },
    {
      title: 'أدوات التجميل',
      description: 'ماركات عالمية وأصلية 100% لجمال يدوم',
      image: 'https://picsum.photos/seed/makeup_cat/600/800',
      color: 'bg-pink-50'
    },
    {
      title: 'الإكسسوارات',
      description: 'لمسات فنية تزيدك بريقاً وتكمل أناقتك',
      image: 'https://picsum.photos/seed/acc_cat/600/800',
      color: 'bg-yellow-50'
    }
  ];

  return (
    <section id="sections" className="py-24 max-w-7xl mx-auto px-4" dir="rtl">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black text-slate-900 mb-4">أقسام المتجر</h2>
        <div className="w-24 h-1.5 bg-pink-600 mx-auto rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {categories.map((cat, index) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <CategoryCard {...cat} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
