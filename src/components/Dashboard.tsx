import React, { useState } from 'react';
import { getSupabase } from '../lib/supabase';
import { LayoutDashboard, Package, ShoppingCart, BarChart3, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: 'abayas',
    image_url: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const supabase = getSupabase();
      const { error } = await supabase
        .from('products')
        .insert([
          {
            ...formData,
            price: parseFloat(formData.price),
            created_at: new Date().toISOString()
          }
        ]);

      if (error) throw error;

      setStatus({ type: 'success', message: 'تمت إضافة المنتج بنجاح!' });
      setFormData({ name: '', price: '', category: 'abayas', image_url: '' });
    } catch (error: any) {
      setStatus({ type: 'error', message: `خطأ في الحفظ: ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50" dir="rtl">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <div className="flex items-center gap-3 mb-12">
          <div className="p-2 bg-rose-600 rounded-lg">
            <LayoutDashboard size={24} />
          </div>
          <h1 className="text-xl font-black text-white">لوحة التحكم</h1>
        </div>
        
        <nav className="space-y-2">
          <a href="#" className="flex items-center gap-3 py-3 px-4 rounded-xl bg-rose-600 text-white font-bold transition-all">
            <Package size={20} />
            إدارة المنتجات
          </a>
          <a href="#" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all font-bold">
            <ShoppingCart size={20} />
            الطلبات الجديدة
          </a>
          <a href="#" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all font-bold">
            <BarChart3 size={20} />
            إحصائيات
          </a>
        </nav>

        <div className="absolute bottom-8 right-6 left-6">
          <div className="p-4 bg-slate-800 rounded-2xl border border-slate-700">
            <p className="text-xs text-slate-400 mb-2">متصل بـ Supabase</p>
            {import.meta.env.VITE_SUPABASE_URL ? (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-bold">قاعدة البيانات نشطة</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                <span className="text-sm font-bold text-amber-500">بانتظار الإعداد</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-12 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <h2 className="text-2xl font-black text-slate-900">إضافة منتج جديد</h2>
            <p className="text-slate-500 font-medium">أدخلي تفاصيل المنتج ليظهر في المتجر مباشرة</p>
          </div>
          
          {status && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold ${
                status.type === 'success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}
            >
              {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              {status.message}
            </motion.div>
          )}
        </header>

        <section className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 max-w-3xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">اسم المنتج</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="block w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-rose-600 focus:ring-0 transition-all font-bold" 
                placeholder="مثال: عباية حرير كلاسيك"
                required 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="block text-sm font-black text-slate-700">السعر (ر.س)</label>
                <input 
                  type="number" 
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="block w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-rose-600 focus:ring-0 transition-all font-bold" 
                  placeholder="0.00"
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-black text-slate-700">القسم</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="block w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-rose-600 focus:ring-0 transition-all font-bold appearance-none"
                >
                  <option value="abayas">عبايات</option>
                  <option value="beauty">تجميل</option>
                  <option value="acc">إكسسوارات</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-black text-slate-700">رابط صورة المنتج</label>
              <input 
                type="url" 
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="https://picsum.photos/..." 
                className="block w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 focus:border-rose-600 focus:ring-0 transition-all font-bold" 
              />
              <p className="text-xs text-slate-400 font-medium">يمكنك استخدام روابط صور من Picsum للتجربة</p>
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              type="submit" 
              className="w-full bg-rose-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-rose-700 transition-all shadow-xl shadow-rose-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Save size={24} />
                  حفظ المنتج في قاعدة البيانات
                </>
              )}
            </motion.button>
          </form>
        </section>
      </main>
    </div>
  );
}
