import Button from '../../components/Button';
import logo from '../../assets/img/nubdexchange_logo.png';

const AboutPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-black bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white shadow-lg p-8">
            <div className="flex h-80 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-100 to-zinc-50 border border-black">
              <img src={logo} alt="BulldogEx" className="h-40 w-40 rounded-full border-2 border-yellow-400 bg-white shadow-lg object-contain" />
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              About Store
            </p>
            <h1 className="max-w-2xl text-4xl font-black leading-tight text-zinc-900">
              Your Campus Shop for Everything You Need
            </h1>
            <p className="mt-4 max-w-lg text-base leading-8 text-zinc-600">
              BulldogEx Shop is your go-to marketplace for campus essentials. We carefully curate products designed for student life, from daily necessities to study supplies and school merchandise. With simple ordering and convenient pickup, we make campus shopping effortless.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/products" variant="primary">
                Shop Now
              </Button>
              <Button to="/">← Back Home</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              By The Numbers
            </p>
            <h2 className="mt-3 text-3xl font-black text-zinc-900">Our Store Stats</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
              <p className="text-4xl font-black text-zinc-900">21</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Items
              </p>
              <p className="mt-2 text-xs text-zinc-600">Carefully selected products</p>
            </div>
            <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
              <p className="text-4xl font-black text-zinc-900">03</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Categories
              </p>
              <p className="mt-2 text-xs text-zinc-600">Organized for easy browsing</p>
            </div>
            <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
              <p className="text-4xl font-black text-zinc-900">03</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Pickup Slots
              </p>
              <p className="mt-2 text-xs text-zinc-600">Convenient collection times</p>
            </div>
            <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
              <p className="text-4xl font-black text-zinc-900">24+</p>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                Orders
              </p>
              <p className="mt-2 text-xs text-zinc-600">From happy students</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                How We Work
              </p>
              <h2 className="mt-3 text-3xl font-black text-zinc-900">Shopping Made Simple</h2>

              <div className="mt-8 space-y-4">
                <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-white font-black mb-4">
                    1
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">Browse</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    Explore our curated product catalog organized by categories for your campus needs.
                  </p>
                </article>

                <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-white font-black mb-4">
                    2
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">Choose</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    View detailed product information, prices, and stock status to make your choice.
                  </p>
                </article>

                <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-white font-black mb-4">
                    3
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900">Pickup</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600">
                    Place your order and pick it up at one of our convenient campus pickup slots.
                  </p>
                </article>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white shadow-lg p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                Product Categories
              </p>
              <h3 className="mt-3 text-2xl font-bold text-zinc-900 mb-6">What We Offer</h3>
              
              <div className="grid gap-3">
                <div className="rounded-lg border-2 border-black bg-gradient-to-r from-zinc-50 to-white p-4 hover:shadow-md transition">
                  <div>
                    <p className="font-semibold text-zinc-900">Daily Essentials</p>
                    <p className="text-xs text-zinc-600">Bags, tumblers, accessories</p>
                  </div>
                </div>
                <div className="rounded-lg border-2 border-black bg-gradient-to-r from-zinc-50 to-white p-4 hover:shadow-md transition">
                  <div>
                    <p className="font-semibold text-zinc-900">Study Supplies</p>
                    <p className="text-xs text-zinc-600">Notebooks, pens, organizers</p>
                  </div>
                </div>
                <div className="rounded-lg border-2 border-black bg-gradient-to-r from-zinc-50 to-white p-4 hover:shadow-md transition">
                  <div>
                    <p className="font-semibold text-zinc-900">Campus Apparel</p>
                    <p className="text-xs text-zinc-600">T-shirts, hoodies, jackets, shoes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-zinc-200 bg-blue-900 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
            Ready to Shop?
          </p>
          <h2 className="mt-3 text-3xl font-black text-zinc-50">Start Your Campus Shopping Today</h2>
          <p className="mt-4 text-base text-zinc-300 max-w-2xl mx-auto">
            Discover everything you need for campus life. Browse our full catalog and find exactly what you're looking for.
          </p>
          <div className="mt-8">
            <Button to="/products" variant="primary">Browse All Products</Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
