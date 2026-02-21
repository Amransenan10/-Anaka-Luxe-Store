/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import ProductGrid from './components/ProductGrid';
import BestSellers from './components/BestSellers';
import WhatsAppCTA from './components/WhatsAppCTA';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import { motion } from 'motion/react';

function Storefront() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <Categories />
        </motion.div>

        <ProductGrid />
        <BestSellers />

        {/* Featured Section */}
        <section className="bg-slate-50 py-24 px-4" dir="rtl">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full border-4 border-rose-100 rounded-[3.5rem]"></div>
              <img 
                src="https://picsum.photos/seed/featured_luxe/800/1000" 
                alt="Featured" 
                className="relative z-10 w-full h-[600px] object-cover rounded-[3.5rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="text-rose-600 font-black tracking-[0.2em] uppercase mb-6 block text-sm">LUXE EXPERIENCE</span>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight">
                جودة استثنائية <br /> وتصاميم تحكي قصتك
              </h2>
              <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                في لوكس أناقة، نؤمن أن كل قطعة تقتنيها هي تعبير عن شخصيتك الفريدة. لذلك نحرص على اختيار أجود الأقمشة وأحدث صيحات التجميل لنضمن لكِ إطلالة ساحرة ومتميزة.
              </p>
              <ul className="space-y-6 mb-12">
                {[
                  'توصيل سريع لجميع مناطق المملكة',
                  'منتجات أصلية 100% من الماركات العالمية',
                  'خدمة عملاء متميزة على مدار الساعة',
                  'سياسة استبدال مرنة وسهلة'
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4 text-slate-800 font-bold text-lg">
                    <span className="w-7 h-7 bg-rose-600 rounded-full flex items-center justify-center text-white text-xs">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="bg-slate-900 text-white px-12 py-5 rounded-2xl text-xl font-black hover:bg-rose-600 transition-all shadow-2xl shadow-slate-200">
                ابدئي التسوق الآن
              </button>
            </div>
          </div>
        </section>

        <WhatsAppCTA />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/admin" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
