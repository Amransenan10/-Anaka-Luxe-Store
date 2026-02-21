import { Instagram, Twitter, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-24 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-slate-800 pb-16">
        {/* About Section */}
        <div id="about" className="col-span-1 md:col-span-1">
          <h4 className="text-2xl font-bold mb-8 text-pink-500">متجر الأناقة</h4>
          <p className="text-slate-400 leading-relaxed font-medium">
            نحن متجر متخصص في تقديم كل ما يخص المرأة العصرية، نجمع بين التراث في العبايات والحداثة في التجميل والإكسسوارات، لنقدم لكِ تجربة تسوق لا تُنسى.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-bold mb-8 text-pink-500">روابط سريعة</h4>
          <ul className="space-y-4 text-slate-400 font-medium">
            <li><a href="#" className="hover:text-pink-400 transition-colors">سياسة الاستبدال</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">الشحن والتوصيل</a></li>
            <li><a href="#" className="hover:text-pink-400 transition-colors">الأسئلة الشائعة</a></li>
            <li><a href="/admin" className="text-slate-600 hover:text-pink-400 transition-colors text-xs">لوحة التحكم (للمسؤول)</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-bold mb-8 text-pink-500">تواصلوا معنا</h4>
          <div className="space-y-4 text-slate-400 font-medium">
            <div className="flex items-center gap-3">
              <Mail size={20} className="text-pink-500" />
              <span>support@anaka-store.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} className="text-pink-500" />
              <span>+966 50 123 4567</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin size={20} className="text-pink-500" />
              <span>الرياض، المملكة العربية السعودية</span>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-bold mb-8 text-pink-500">تابعونا على</h4>
          <p className="text-slate-400 mb-6 font-medium">اشتركي في نشرتنا البريدية ليصلك كل جديد</p>
          <div className="flex space-x-4 space-x-reverse">
            <a href="#" className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center hover:bg-pink-600 transition-all duration-300 group">
              <Instagram size={24} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center hover:bg-pink-600 transition-all duration-300 group">
              <Twitter size={24} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center hover:bg-pink-600 transition-all duration-300 group">
              <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-500 text-sm font-medium">
          جميع الحقوق محفوظة لمتجر الأناقة &copy; {new Date().getFullYear()}
        </p>
        <div className="flex gap-6 text-slate-500 text-sm font-medium">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" />
        </div>
      </div>
    </footer>
  );
}
