import { Star, StarHalf } from 'lucide-react';

interface ProductProps {
  key?: string | number;
  image: string;
  title: string;
  price: string;
  oldPrice?: string;
  rating: number;
  reviews: number;
  badge?: string;
  showAddButton?: boolean;
}

export default function ProductCard({
  image,
  title,
  price,
  oldPrice,
  rating,
  reviews,
  badge,
  showAddButton = false,
}: ProductProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-4 transition-shadow hover:shadow-lg group relative flex flex-col h-full">
      {badge && (
        <div className="absolute top-3 left-3 bg-[#e3000f] text-white text-[10px] font-bold px-2 py-0.5 rounded z-10">
          {badge}
        </div>
      )}
      <div className="aspect-square relative mb-4 overflow-hidden rounded-md bg-gray-50 flex items-center justify-center">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-snug mb-2 flex-grow">
          {title}
        </h3>
        
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => {
              if (i + 1 <= rating) {
                return <Star key={i} size={14} fill="currentColor" />;
              } else if (i + 0.5 === rating) {
                return <StarHalf key={i} size={14} fill="currentColor" />;
              } else {
                return <Star key={i} size={14} className="text-gray-300" />;
              }
            })}
          </div>
          <span className="text-xs text-gray-400">({reviews})</span>
        </div>
        
        <div className="flex items-end gap-2 mb-3">
          <span className="text-base font-bold text-gray-900">{price}</span>
          {oldPrice && (
            <span className="text-sm text-gray-400 line-through mb-[2px]">{oldPrice}</span>
          )}
        </div>

        {showAddButton && (
          <button className="w-max bg-[#e3000f] text-white text-xs font-bold px-4 py-2 rounded-sm hover:bg-red-700 transition-colors mt-auto">
            ADD TO CART
          </button>
        )}
      </div>
    </div>
  );
}
