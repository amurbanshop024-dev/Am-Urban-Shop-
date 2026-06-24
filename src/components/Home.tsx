import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';

export default function Home() {
  const featuredProducts = [
    {
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
      title: "SX21 2-in-1 Wireless Microphone",
      price: "৳ 1,199",
      oldPrice: "৳ 1,500",
      rating: 4.5,
      reviews: 128,
      showAddButton: true,
    },
    {
      image: "https://images.unsplash.com/photo-1628102491629-77858ab5721d?w=500&q=80",
      title: "WGP Mini UPS 10400mAh Backup",
      price: "৳ 1,499",
      oldPrice: "৳ 1,800",
      rating: 4,
      reviews: 96,
      showAddButton: true,
    },
    {
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
      title: "M10 TWS Wireless Earbuds",
      price: "৳ 799",
      oldPrice: "৳ 1,200",
      rating: 4.5,
      reviews: 75,
      showAddButton: true,
    },
    {
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
      title: "Smart Watch Y68 Ultra Series",
      price: "৳ 1,399",
      oldPrice: "৳ 1,800",
      rating: 4,
      reviews: 63,
      showAddButton: true,
    },
    {
      image: "https://images.unsplash.com/photo-1560159821-696c6460e42f?w=500&q=80",
      title: "Magcubic HY300 Mini Projector",
      price: "৳ 4,999",
      oldPrice: "৳ 6,200",
      rating: 4.5,
      reviews: 51,
      showAddButton: true,
    },
    {
      image: "https://images.unsplash.com/photo-1609081219090-a6d81d3085bf?w=500&q=80",
      title: "10000mAh Power Bank Fast Charging",
      price: "৳ 699",
      oldPrice: "৳ 1,000",
      rating: 4.5,
      reviews: 88,
      showAddButton: true,
    },
  ];

  const bestSellers = [
    {
      ...featuredProducts[0],
      title: "Wireless Microphone SX21",
      badge: "SALE",
      showAddButton: false,
    },
    {
      ...featuredProducts[1],
      badge: "SALE",
      showAddButton: false,
    },
    {
      ...featuredProducts[2],
      badge: "SALE",
      showAddButton: false,
    },
    {
      ...featuredProducts[3],
      showAddButton: false,
    },
    {
      ...featuredProducts[4],
      badge: "SALE",
      showAddButton: false,
    },
  ];

  const testimonials = [
    {
      rating: 5,
      text: "খুব ভালো প্রোডাক্ট এবং ফাস্ট ডেলিভারি পেয়েছি।",
      name: "Rafiq Hasan",
      location: "Dhaka",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
    },
    {
      rating: 5,
      text: "প্রোডাক্টের কোয়ালিটি অসাধারণ, খুবই সন্তুষ্ট।",
      name: "Nusrat Jahan",
      location: "Chattogram",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    },
    {
      rating: 5,
      text: "Trusted seller, will shop again. Highly recommended!",
      name: "Aminul Islam",
      location: "Sylhet",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    },
  ];

  return (
    <div className="bg-gray-50 pb-16">
      {/* Hero Section */}
      <section className="bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          <div className="w-[260px] hidden md:block shrink-0 bg-white text-gray-800 self-stretch border-r border-gray-200 text-sm">
            <ul className="py-2">
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">📱</span> Electronics
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">🎧</span> Mobile Accessories
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">💻</span> Computer Accessories
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">🏠</span> Home & Living
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">⌚</span> Gadgets
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">👕</span> Fashion
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">💊</span> Health & Beauty
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">⚽</span> Sports & Outdoor
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3">
                <span className="text-gray-400">🧸</span> Toys & Kids
              </li>
              <li className="px-4 py-2.5 hover:bg-gray-50 cursor-pointer flex items-center gap-3 font-medium text-gray-900 border-t border-gray-100 mt-2 pt-3">
                More Categories
              </li>
            </ul>
          </div>
          
          <div className="flex-1 px-8 py-12 md:py-20 relative overflow-hidden flex flex-col justify-center min-h-[400px]">
            <div className="relative z-10 max-w-lg">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
                Upgrade Your <br/>
                <span className="text-[#e3000f]">Digital Life</span>
              </h2>
              <p className="text-lg text-gray-300 mb-8 max-w-md">
                Discover the latest gadgets with best deals
              </p>
              <button className="bg-[#e3000f] text-white font-bold px-8 py-3 rounded hover:bg-red-700 transition-colors">
                SHOP NOW
              </button>
            </div>
            
            {/* Hero Image Mockup Area */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/2 h-[120%] opacity-20 md:opacity-100 bg-gradient-to-l from-transparent to-[#111111] z-0 pointer-events-none"></div>
             <img 
              src="https://images.unsplash.com/photo-1550009158-9efff6c0e5a9?auto=format&fit=crop&w=800&q=80" 
              alt="Gadgets" 
              className="absolute right-0 top-1/2 -translate-y-1/2 h-[90%] object-contain opacity-40 md:opacity-100 z-0 mix-blend-screen"
            />
            
            {/* Slider Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-[#e3000f]"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
              <div className="w-2.5 h-2.5 rounded-full bg-gray-400"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-[#e3000f] rounded-full flex items-center justify-center text-[#e3000f] shrink-0">
               <span className="text-lg">🚚</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">FREE DELIVERY</h4>
              <p className="text-xs text-gray-500">On order over ৳999</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border border-[#e3000f] rounded-full flex items-center justify-center text-[#e3000f] shrink-0">
               <span className="text-lg">💰</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">CASH ON DELIVERY</h4>
              <p className="text-xs text-gray-500">Pay when you receive</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 border border-[#e3000f] rounded-full flex items-center justify-center text-[#e3000f] shrink-0">
               <span className="text-lg">🔒</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">100% SECURE PAYMENT</h4>
              <p className="text-xs text-gray-500">Your payment is safe</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 border border-[#e3000f] rounded-full flex items-center justify-center text-[#e3000f] shrink-0">
               <span className="text-lg">🎧</span>
            </div>
            <div>
              <h4 className="font-bold text-sm text-gray-900">24/7 SUPPORT</h4>
              <p className="text-xs text-gray-500">Dedicated support</p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 space-y-12 py-12">
        {/* Featured Products */}
        <section>
          <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-2">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">FEATURED PRODUCTS</h2>
            <a href="#" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {featuredProducts.map((product, idx) => (
              <ProductCard key={idx} {...product} />
            ))}
          </div>
        </section>

        {/* Promo Banners */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0b1021] text-white p-8 rounded-lg relative overflow-hidden min-h-[160px] flex flex-col justify-center">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-1">MEGA SALE</h3>
              <p className="text-gray-300 font-medium mb-4">UP TO 50% OFF</p>
              <button className="bg-[#e3000f] text-white text-xs font-bold px-4 py-1.5 rounded hover:bg-red-700 transition-colors">SHOP NOW</button>
            </div>
            <img src="https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=300&q=80" alt="Headphones" className="absolute right-0 bottom-0 h-[110%] object-cover opacity-60 mix-blend-screen -mr-8" />
          </div>
          <div className="bg-[#051c2c] text-white p-8 rounded-lg relative overflow-hidden min-h-[160px] flex flex-col justify-center">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-1">NEW ARRIVALS</h3>
              <p className="text-gray-300 font-medium mb-4">JUST LAUNCHED</p>
              <button className="bg-[#e3000f] text-white text-xs font-bold px-4 py-1.5 rounded hover:bg-red-700 transition-colors">SHOP NOW</button>
            </div>
             <img src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=300&q=80" alt="Smartwatch" className="absolute right-0 bottom-0 h-[100%] object-cover opacity-60 mix-blend-screen -mr-4" />
          </div>
          <div className="bg-[#1b0a21] text-white p-8 rounded-lg relative overflow-hidden min-h-[160px] flex flex-col justify-center">
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-1">BEST SELLER</h3>
              <p className="text-gray-300 font-medium mb-4">TOP RATED PRODUCTS</p>
              <button className="bg-[#e3000f] text-white text-xs font-bold px-4 py-1.5 rounded hover:bg-red-700 transition-colors">SHOP NOW</button>
            </div>
             <img src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=300&q=80" alt="Camera" className="absolute right-0 bottom-0 h-[110%] object-cover opacity-60 mix-blend-screen -mr-4" />
          </div>
        </section>

        {/* Best Seller */}
        <section>
          <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-2">
            <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide">BEST SELLER</h2>
            <a href="#" className="text-sm text-blue-600 font-medium flex items-center gap-1 hover:underline">
              View All <ArrowRight size={14} />
            </a>
          </div>
          <div className="relative group">
             {/* Slider Navigation Buttons */}
             <button className="absolute left-0 top-1/2 -translate-y-1/2 -ml-4 w-10 h-10 bg-white shadow-md border border-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-900 hover:shadow-lg transition-all z-10 opacity-0 group-hover:opacity-100">
               <ChevronLeft size={20} />
             </button>
             <button className="absolute right-0 top-1/2 -translate-y-1/2 -mr-4 w-10 h-10 bg-white shadow-md border border-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:text-gray-900 hover:shadow-lg transition-all z-10 opacity-0 group-hover:opacity-100">
               <ChevronRight size={20} />
             </button>
             
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {bestSellers.map((product, idx) => (
                <div key={idx} className="min-w-[200px] md:min-w-[220px] lg:min-w-[240px] snap-start shrink-0">
                  <ProductCard {...product} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 uppercase tracking-wide mb-6 border-b border-gray-200 pb-2">WHAT OUR CUSTOMER SAY</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col h-full">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg></span>
                  ))}
                </div>
                <p className="text-gray-800 font-medium mb-6 flex-grow">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
