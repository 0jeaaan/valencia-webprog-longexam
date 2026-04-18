import { useParams } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import products from '../../assets/product-content.js'
import { useState } from 'react';

const categoryEmojis = {
  'Bags': '🎒',
  'Merchandise': '🎁',
  'Drinkware': '🥤',
  'Apparel': '�',
  'Accessories': '�',
  'Stationery': '�',
  'Tech': '�',
  'Workspace': '�️',
};

function ProductPage() {
  const { name } = useParams();
  const product = products.find(product => product.name === name);
  const [imageError, setImageError] = useState(false);

  if (!product) {
    return (
      <div className="flex w-full flex-col gap-6">
        <section className="border-y-2 border-zinc-900 bg-gradient-to-br from-zinc-50 to-white px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-black text-zinc-900 mb-4">Product Not Found</h1>
            <p className="text-base text-zinc-600 mb-8">The product you're looking for doesn't exist.</p>
            <Button to="/products" variant="primary">Back to Products</Button>
          </div>
        </section>
      </div>
    );
  }

  const imagePath = `/src/assets/img/${product.image}`;

  return (
    <div className="flex w-full flex-col gap-6">
      
      <section className="border-y-2 border-zinc-900 bg-gradient-to-b from-zinc-50 to-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <Button to="/products">← Back to Products</Button>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                {product.category}
              </p>
              <h1 className="text-4xl sm:text-5xl font-black leading-tight text-zinc-900">
                {product.title}
              </h1>
              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-3xl font-black text-zinc-900">{product.price}</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider border border-zinc-900 ${
                    product.stock === 'In stock' 
                      ? 'bg-green-100 text-green-900' 
                      : product.stock === 'Low stock'
                      ? 'bg-yellow-100 text-yellow-900'
                      : 'bg-blue-100 text-blue-900'
                  }`}>
                    {product.stock}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex aspect-square items-center justify-center rounded-2xl border-2 border-zinc-900 bg-gradient-to-br from-zinc-100 to-zinc-50 overflow-hidden">
              {!imageError ? (
                <img
                  src={imagePath}
                  alt={product.title}
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-8xl">
                  {categoryEmojis[product.category] || '📦'}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 mb-6">About This Product</h2>
              <div className="space-y-4">
                {product.content.map((paragraph, index) => (
                  <p key={index} className="text-base leading-8 text-zinc-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-zinc-900 bg-gradient-to-br from-zinc-50 to-white p-8">
              <h3 className="text-xl font-bold text-zinc-900 mb-6">Product Details</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Category</p>
                  <p className="text-base font-semibold text-zinc-900">{product.category}</p>
                </div>
                
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Price</p>
                  <p className="text-2xl font-black text-zinc-900">{product.price}</p>
                </div>
                
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">Availability</p>
                  <p className={`inline-block px-3 py-2 rounded-full text-sm font-bold uppercase tracking-wide border border-zinc-900 ${
                    product.stock === 'In stock' 
                      ? 'bg-green-100 text-green-900' 
                      : product.stock === 'Low stock'
                      ? 'bg-yellow-100 text-yellow-900'
                      : 'bg-blue-100 text-blue-900'
                  }`}>
                    {product.stock}
                  </p>
                </div>

                <div className="border-t border-zinc-200 pt-6 mt-6">
                  <Button variant="primary" className="w-full mb-3">Add to Cart</Button>
                  <Button to="/auth/signin" className="w-full">Sign In to Continue</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-900 bg-zinc-900 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-black text-zinc-50 mb-4">Looking for Something Else?</h2>
          <p className="text-base text-zinc-300 mb-8">Browse our full collection of campus essentials.</p>
          <Button to="/products" variant="primary">Continue Shopping</Button>
        </div>
      </section>
    </div>
  );
}

export default ProductPage;
