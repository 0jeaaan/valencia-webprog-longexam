import Button from './Button';
import { useState } from 'react';

const CategoryBadge = ({ category, index }) => {
  const categoryEmojis = {
    'Bags': '🎒',
    'Merchandise': '🎁',
    'Drinkware': '🥤',
    'Apparel': '👕',
    'Accessories': '�',
    'Stationery': '�',
    'Tech': '�',
    'Workspace': '🖥️',
  };
  
  const colors = [
    'bg-blue-100',
    'bg-green-100',
    'bg-purple-100',
    'bg-pink-100',
    'bg-yellow-100',
    'bg-red-100',
    'bg-indigo-100',
    'bg-cyan-100',
  ];
  
  return (
    <span className={`${colors[index % colors.length]} text-zinc-700`}>
      {categoryEmojis[category] || '📦'}
    </span>
  );
};

const ProductCard = ({ product, index }) => {
  const [imageError, setImageError] = useState(false);

  const imagePath = `/src/assets/img/${product.image}`;

  return (
    <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-5 hover:shadow-lg transition overflow-hidden flex flex-col h-full">
      <div className="flex aspect-4/3 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-50 border border-black mb-4 overflow-hidden">
        {!imageError ? (
          <img
            src={imagePath}
            alt={product.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-6xl flex items-center justify-center w-full h-full bg-gradient-to-br from-zinc-200 to-zinc-100">
            <CategoryBadge category={product.category} index={index} />
          </div>
        )}
      </div>
      <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
        {product.category} #{String(index + 1).padStart(2, '0')}
      </p>
      <h3 className="mt-2 text-lg font-bold text-blue-900">{product.title}</h3>
      <p className="mt-2 text-base font-black text-blue-900">{product.price}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-zinc-500">
        {product.stock}
      </p>
      <p className="mt-3 text-sm leading-6 text-zinc-600 line-clamp-2 flex-grow">
        {product.content[0]}
      </p>
      <Button to={`/products/${product.name}`} className="mt-5 w-full" variant="primary">
        View Details
      </Button>
    </article>
  );
};

export default ProductCard;
