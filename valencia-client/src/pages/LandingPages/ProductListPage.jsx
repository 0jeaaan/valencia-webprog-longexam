import { useSearchParams } from 'react-router-dom';
import Button from '../../components/Button.jsx';
import ProductList from '../../components/ProductList.jsx';
import products from '../../assets/product-content.js';

const ProductListPage = () => {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category');

  const filteredProducts = category
    ? products.filter(p => p.category === category)
    : products;

  const getCategoryTitle = () => {
    switch (category) {
      case 'Daily Essentials':
        return 'Daily Essentials';
      case 'Study Supplies':
        return 'Study Supplies';
      case 'Campus Apparel':
        return 'Campus Apparel';
      default:
        return 'Shop Campus Essentials';
    }
  };

  const getCategoryDescription = () => {
    switch (category) {
      case 'Daily Essentials':
        return 'Tote bags, pouches, tumblers, lanyards, wallets, and umbrellas for everyday campus life.';
      case 'Study Supplies':
        return 'Notebooks, binders, sticky notes, highlighters, and pens for effective studying and organization.';
      case 'Campus Apparel':
        return 'T-shirts, polos, hoodies, jackets, jeans, shoes, and accessories to complete your style.';
      default:
        return 'Browse practical items for class, study, commute, and everyday campus routines. Discover everything you need from one trusted source.';
    }
  };

  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-zinc-200 bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
            Products
          </p>
          <h1 className="max-w-2xl text-4xl font-black leading-tight text-zinc-900">
            {getCategoryTitle()}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-zinc-600">
            {getCategoryDescription()}
          </p>
          <div className="mt-8">
            <Button to="/">← Back Home</Button>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-200 bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Featured Products ({filteredProducts.length})
            </p>
            <h2 className="mt-3 text-3xl font-black text-zinc-900">{category || 'All items'}</h2>
          </div>

          <ProductList products={filteredProducts} />
        </div>
      </section>
    </div>
  );
}

export default ProductListPage
