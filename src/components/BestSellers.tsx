import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getSupabase } from '../lib/supabase';
import { Loader2 } from 'lucide-react';

interface BestSellerProduct {
  id: number | string;
  title: string;
  category: string;
  price: string;
  image: string;
}

function BestSellerCard({ product }: { product: BestSellerProduct }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-[2rem] mb-6 shadow-lg shadow-slate-200/50">
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-[450px] object-cover transition duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <span className="absolute top-6 right-6 bg-black/60 text-white text-xs font-bold px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20">
          {product.category}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <h3 className="text-2xl font-black text-slate-800 mb-2 group-hover:text-rose-600 transition-colors">
        {product.title}
      </h3>
      <p className="text-rose-600 font-black text-xl">{product.price} ر.س</p>
    </motion.div>
  );
}

export default function BestSellers() {
  const [products, setProducts] = useState<BestSellerProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const mockProducts: BestSellerProduct[] = [
    {
      id: 1,
      title: 'عباية مخمل فاخرة',
      category: 'أزياء',
      price: '550',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 2,
      title: 'مجموعة العناية المتكاملة',
      category: 'تجميل',
      price: '280',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 3,
      title: 'طقم مطلي بالذهب',
      category: 'إكسسوار',
      price: '190',
      image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=500&q=80'
    }
  ];

  useEffect(() => {
    async function fetchBestSellers() {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .limit(3);

        if (error) throw error;

        if (data && data.length > 0) {
          const formatted = data.map((p: any) => ({
            id: p.id,
            title: p.name,
            category: p.category === 'abayas' ? 'أزياء' : p.category === 'beauty' ? 'تجميل' : 'إكسسوار',
            price: p.price.toString(),
            image: p.image_url || 'https://picsum.photos/seed/placeholder/600/800'
          }));
          setProducts(formatted);
        } else {
          setProducts(mockProducts);
        }
      } catch (err) {
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    }

    fetchBestSellers();
  }, []);

  return (
    <section className="py-24 max-w-7xl mx-auto px-4" dir="rtl">
      <div className="mb-16">
        <h2 className="text-4xl font-black text-slate-900">الأكثر مبيعاً</h2>
        <div className="h-1.5 w-20 bg-rose-600 mt-4 rounded-full"></div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-rose-600" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product) => (
            <div key={product.id}>
              <BestSellerCard product={product} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
