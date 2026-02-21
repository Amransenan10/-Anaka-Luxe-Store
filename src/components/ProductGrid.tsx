import { Plus, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getSupabase } from '../lib/supabase';

interface Product {
  id: number | string;
  title: string;
  category: string;
  price: string;
  image: string;
  isNew?: boolean;
  bgColor: string;
}

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="product-card group cursor-pointer"
    >
      <div className={`relative overflow-hidden rounded-2xl ${product.bgColor || 'bg-slate-100'} mb-4 aspect-[3/4] shadow-sm border border-slate-50`}>
        {product.isNew && (
          <span className="absolute top-4 right-4 z-10 bg-rose-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">
            جديد
          </span>
        )}
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-rose-600 transition-colors line-clamp-1">
        {product.title}
      </h3>
      <p className="text-slate-400 text-sm mb-3 font-medium">{product.category}</p>
      
      <div className="flex justify-between items-center">
        <span className="text-rose-600 font-black text-xl">{product.price} ر.س</span>
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="bg-slate-900 text-white p-2.5 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-slate-200"
        >
          <Plus size={20} />
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function ProductGrid() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const mockProducts: Product[] = [
    {
      id: 1,
      title: 'عباية حرير كلاسيك - سوداء',
      category: 'قسم العبايات',
      price: '450',
      image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600&h=800&q=80',
      isNew: true,
      bgColor: 'bg-slate-100'
    },
    {
      id: 2,
      title: 'باليت ظلال عيون - ألوان ترابية',
      category: 'قسم التجميل',
      price: '180',
      image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=600&h=800&q=80',
      bgColor: 'bg-pink-50'
    },
    {
      id: 3,
      title: 'عقد مطلي ذهب عيار 18',
      category: 'إكسسوارات',
      price: '220',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&h=800&q=80',
      bgColor: 'bg-yellow-50'
    },
    {
      id: 4,
      title: 'عباية شيفون مطرزة يدويًا',
      category: 'قسم العبايات',
      price: '580',
      image: 'https://images.unsplash.com/photo-1563170351-be82bc888bb4?auto=format&fit=crop&w=600&h=800&q=80',
      bgColor: 'bg-slate-100'
    }
  ];

  useEffect(() => {
    async function fetchProducts() {
      try {
        const supabase = getSupabase();
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(4);

        if (error) throw error;

        if (data && data.length > 0) {
          const formattedProducts = data.map((p: any) => ({
            id: p.id,
            title: p.name,
            category: p.category === 'abayas' ? 'قسم العبايات' : p.category === 'beauty' ? 'قسم التجميل' : 'إكسسوارات',
            price: p.price.toString(),
            image: p.image_url || 'https://picsum.photos/seed/placeholder/600/800',
            bgColor: p.category === 'beauty' ? 'bg-pink-50' : p.category === 'acc' ? 'bg-yellow-50' : 'bg-slate-100'
          }));
          setProducts(formattedProducts);
        } else {
          setProducts(mockProducts);
        }
      } catch (err) {
        console.log('Supabase not configured or error fetching, using mock data');
        setProducts(mockProducts);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <section id="products" className="py-24 max-w-7xl mx-auto px-4" dir="rtl">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-black text-slate-900">وصلنا حديثاً</h2>
          <div className="h-1.5 w-20 bg-rose-600 mt-3 rounded-full"></div>
        </div>
        <a href="#" className="text-rose-600 font-bold hover:underline flex items-center gap-2 transition-all hover:gap-3">
          عرض الكل 
          <span className="text-xl">←</span>
        </a>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-rose-600" size={40} />
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
