import Button from '../../components/Button';
import banner from '../../assets/img/nu_bulldogex_banner.jpg';

const HomePage = () => {
    return (
        <div className="flex w-full flex-col gap-6">
            <section className="relative min-h-[28rem] overflow-hidden border-y-2 border-white/30 bg-zinc-900 px-4 py-10 sm:px-6 lg:px-8">
                <img
                    src={banner}
                    alt="BulldogEx Shop Banner"
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/60 to-zinc-900/30" />

                <div className="relative z-10 flex min-h-[22rem] items-start justify-end text-right sm:min-h-[24rem]">
                    <div className="max-w-xl">
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-200">
                            Campus Marketplace
                        </p>
                        <h1 className="text-4xl sm:text-5xl font-black leading-tight text-zinc-50">
                            Welcome to BulldogEx Shop
                        </h1>
                        <p className="mt-4 text-base leading-7 text-zinc-100 sm:text-lg">
                            Explore campus essentials, study supplies, and apparel in one quick storefront.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-end gap-3">
                            <Button to="/products" variant="primary">
                                Shop Now
                            </Button>
                            <Button to="/about">
                                About Store
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-200 bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 text-center">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            Store Overview
                        </p>
                        <h2 className="mt-3 text-3xl font-black text-zinc-900">Store at a glance</h2>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-3xl font-black text-zinc-900">20+</h3>
                            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                Products
                            </p>
                            <p className="mt-2 text-xs text-zinc-600 flex-grow">
                                Daily essentials to apparel
                            </p>
                        </article>
                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-3xl font-black text-zinc-900">03</h3>
                            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                Categories
                            </p>
                            <p className="mt-2 text-xs text-zinc-600 flex-grow">
                                Organized for easy browsing
                            </p>
                        </article>
                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-3xl font-black text-zinc-900">03</h3>
                            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                Pickup Slots
                            </p>
                            <p className="mt-2 text-xs text-zinc-600 flex-grow">
                                Convenient collection times
                            </p>
                        </article>
                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-3xl font-black text-zinc-900">24+</h3>
                            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-500">
                                Orders
                            </p>
                            <p className="mt-2 text-xs text-zinc-600 flex-grow">
                                From happy campus students
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-zinc-200 bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-8 text-center">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                            Shop Sections
                        </p>
                        <h2 className="mt-3 text-3xl font-black text-zinc-900">Browse by category</h2>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-lg font-bold text-zinc-900">Daily Essentials</h3>
                            <p className="mt-3 text-sm text-zinc-600 flex-grow">
                                Tote bags, pouches, tumblers, lanyards, wallets, and umbrellas for everyday campus life.
                            </p>
                            <Button to="/products?category=Daily Essentials" variant="primary" className="mt-6 w-full">Shop Now</Button>
                        </article>

                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-lg font-bold text-zinc-900">Study Supplies</h3>
                            <p className="mt-3 text-sm text-zinc-600 flex-grow">
                                Notebooks, binders, sticky notes, highlighters, and pens for effective studying and organization.
                            </p>
                            <Button to="/products?category=Study Supplies" variant="primary" className="mt-6 w-full">Shop Supplies</Button>
                        </article>

                        <article className="rounded-2xl border-2 border-black bg-gradient-to-br from-zinc-50 to-white p-6 hover:shadow-lg transition flex flex-col">
                            <h3 className="text-lg font-bold text-zinc-900">Campus Apparel</h3>
                            <p className="mt-3 text-sm text-zinc-600 flex-grow">
                                T-shirts, polos, hoodies, jackets, jeans, shoes, and accessories to complete your style.
                            </p>
                            <Button to="/products?category=Campus Apparel" variant="primary" className="mt-6 w-full">View Apparel</Button>
                        </article>
                    </div>
                </div>
            </section>

            <section className="border-y-2 border-white/30 bg-blue-900 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="text-center">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-400">
                            Why Choose Us
                        </p>
                        <h2 className="mt-3 text-3xl font-black text-zinc-50">Fast, Easy, Campus-Ready</h2>
                        <p className="mt-4 text-base text-zinc-300 max-w-2xl mx-auto">
                            BulldogEx Shop is your trusted campus marketplace. We deliver quality products designed for student life, with quick ordering and convenient pickup.
                        </p>
                        <div className="mt-8">
                            <Button to="/auth/signin" variant="primary">Get Started</Button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
