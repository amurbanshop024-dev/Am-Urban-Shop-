import { ReactNode } from 'react';
import {
  Phone,
  Truck,
  Heart,
  User,
  Search,
  ShoppingCart,
  Menu,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  MapPin,
  Mail,
} from 'lucide-react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-800">
      {/* Top Bar */}
      <div className="bg-gray-100 border-b border-gray-200 py-1.5 text-xs text-gray-500 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-1.5">
            <Phone size={14} className="text-gray-600" />
            <span>Hotline: +880 1234-567890</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-1.5 hover:text-red-600 transition-colors">
              <Truck size={14} className="text-gray-600" />
              Track Order
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:text-red-600 transition-colors">
              <Heart size={14} className="text-gray-600" />
              Wishlist
            </a>
            <a href="#" className="flex items-center gap-1.5 hover:text-red-600 transition-colors">
              <User size={14} className="text-gray-600" />
              Login / Register
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white py-5 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#e3000f] text-white flex items-center justify-center rounded-lg font-bold text-2xl relative overflow-hidden">
              <span className="relative z-10">A</span>
              <div className="absolute inset-0 bg-black opacity-10"></div>
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-gray-900 leading-none">
                <span className="text-[#e3000f]">AM</span> URBAN SHOP
              </h1>
              <p className="text-xs text-gray-500 font-medium">Smart Shopping, Better Living</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:flex">
            <div className="flex w-full border border-gray-300 rounded-md overflow-hidden focus-within:border-gray-400 focus-within:ring-1 focus-within:ring-gray-400 transition-shadow">
              <input
                type="text"
                placeholder="Search for products..."
                className="w-full px-4 py-2.5 text-sm outline-none text-gray-700"
              />
              <div className="border-l border-gray-300 flex items-center bg-gray-50 px-3 cursor-pointer select-none">
                <span className="text-sm text-gray-600 mr-2">All Categories</span>
                <ChevronDown size={16} className="text-gray-400" />
              </div>
              <button className="bg-[#e3000f] text-white px-6 hover:bg-red-700 transition-colors flex items-center justify-center">
                <Search size={20} />
              </button>
            </div>
          </div>

          {/* Cart Info */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <ShoppingCart size={28} className="text-gray-700" />
              <span className="absolute -top-1 -right-2 bg-[#e3000f] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-white">
                0
              </span>
            </div>
            <div className="hidden sm:block">
              <p className="text-xs text-gray-500 font-medium">My Cart</p>
              <p className="text-sm font-bold text-gray-900 leading-none">৳ 0.00</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex">
          {/* Categories Dropdown Button */}
          <div className="w-[260px] bg-[#e3000f] text-white flex items-center justify-between px-4 py-3 cursor-pointer">
            <div className="flex items-center gap-2 font-bold text-sm uppercase tracking-wide">
              <Menu size={20} />
              ALL CATEGORIES
            </div>
            <Menu size={20} />
          </div>

          {/* Nav Links */}
          <ul className="flex items-center gap-8 ml-8 text-sm font-bold uppercase tracking-wide text-gray-700">
            <li><a href="#" className="text-[#e3000f]">HOME</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">SHOP</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">CATEGORIES</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">BEST SELLER</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">NEW ARRIVALS</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">BLOG</a></li>
            <li><a href="#" className="hover:text-[#e3000f] transition-colors">CONTACT US</a></li>
          </ul>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#111111] text-gray-300 pt-16 pb-6 text-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* About Us */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">ABOUT US</h3>
              <p className="mb-6 leading-relaxed">
                AM Urban Shop is your trusted online shopping destination. We provide best quality products with fast delivery and excellent customer service.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#e3000f] transition-colors text-white"><Facebook size={16} /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#e3000f] transition-colors text-white"><Instagram size={16} /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#e3000f] transition-colors text-white"><Twitter size={16} /></a>
                <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#e3000f] transition-colors text-white"><Youtube size={16} /></a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">QUICK LINKS</h3>
              <ul className="space-y-2.5">
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Shop</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Track Order</a></li>
              </ul>
            </div>

            {/* Customer Service */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">CUSTOMER SERVICE</h3>
              <ul className="space-y-2.5">
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Return Policy</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-[#e3000f] transition-colors">Privacy Policy</a></li>
              </ul>
            </div>

            {/* Contact Us */}
            <div>
              <h3 className="text-white font-bold text-lg mb-4">CONTACT US</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 text-gray-400" />
                  <span>+880 1234-567890</span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 text-gray-400" />
                  <span>support@amurbanshop.com</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 text-gray-400" />
                  <span>Dhaka, Bangladesh</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm">© 2024 AM Urban Shop. All Rights Reserved.</p>
            <div className="flex gap-2">
              <div className="bg-white px-2 py-1 rounded text-xs font-bold text-blue-900 border border-gray-200">VISA</div>
              <div className="bg-white px-2 py-1 rounded text-xs font-bold text-red-500 border border-gray-200 flex items-center">
                <div className="w-3 h-3 rounded-full bg-red-500 -mr-1 opacity-80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80 mix-blend-multiply"></div>
              </div>
              <div className="bg-white px-2 py-1 rounded text-xs font-bold text-blue-500 border border-gray-200">AMEX</div>
              <div className="bg-white px-2 py-1 rounded text-xs font-bold text-pink-600 border border-gray-200">bKash</div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a href="#" className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-colors z-50">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.125-.339-.153-.873-.34-1.572-.969-.854-.77-1.421-1.745-1.464-1.803-.043-.057-.35-.466-.35-1.127 0-.66.339-.98.455-1.109.117-.129.255-.162.339-.162.085 0 .17.001.242.004.075.003.172-.03.267.2.1.242.342.835.374.901.031.066.052.143.01.229-.043.085-.064.137-.128.223-.064.085-.133.19-.191.265-.063.08-.13.167-.052.302.078.135.348.575.748.932.516.46 1.056.666 1.155.722.099.057.156.049.215-.02.059-.068.254-.295.321-.397.068-.101.136-.084.225-.052.088.032.56.264.656.312.097.049.161.074.185.114.024.041.024.237-.12.642z"/>
          <path d="M11.994 2C6.471 2 2 6.471 2 11.995c0 1.776.463 3.491 1.344 5L2 22l5.122-1.344A9.957 9.957 0 0011.994 22c5.522 0 9.994-4.471 9.994-9.995C21.988 6.471 17.516 2 11.994 2zm0 18.283c-1.442 0-2.855-.386-4.092-1.118l-.293-.174-3.037.797.81-2.962-.191-.304a8.293 8.293 0 01-1.272-4.498c0-4.57 3.718-8.288 8.287-8.288 4.57 0 8.287 3.718 8.287 8.288 0 4.57-3.718 8.288-8.287 8.288z"/>
        </svg>
      </a>
    </div>
  );
}
