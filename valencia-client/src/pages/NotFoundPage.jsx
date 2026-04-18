import Button from '../components/Button';

const NotFoundPage = () => {
  return (
    <div className="flex w-full flex-col gap-6">
      <section className="border-y-2 border-black bg-gradient-to-br from-zinc-50 to-zinc-100 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Error
            </p>
            <h1 className="text-7xl sm:text-8xl font-black leading-tight text-zinc-900 mb-4">
              404
            </h1>
            <div className="w-24 h-1 bg-black mx-auto rounded-full mb-6"></div>
          </div>
          
          <p className="text-lg sm:text-xl leading-8 text-zinc-600 mb-4">
            Oops! Page not found.
          </p>
          <p className="text-base leading-7 text-zinc-600 mb-8">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track!
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/">Back Home</Button>
            <Button to="/products" variant="primary">View Products</Button>
          </div>
        </div>
      </section>

      <section className="border-y-2 border-black bg-zinc-50 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
              Quick Navigation
            </p>
            <h2 className="mt-3 text-3xl font-bold text-zinc-900">Explore the store</h2>
          </div>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-3xl border-2 border-black bg-gradient-to-br from-zinc-100 to-zinc-50 p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-zinc-50 text-xl font-bold mb-4">
                🏠
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">Home</h3>
              <p className="mt-2 text-sm text-zinc-600">Return to the homepage and explore what's new at BulldogEx</p>
              <Button to="/" className="mt-4 w-full">Go Home</Button>
            </article>
            
            <article className="rounded-3xl border-2 border-black bg-gradient-to-br from-zinc-100 to-zinc-50 p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-zinc-50 text-xl font-bold mb-4">
                🛍️
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">Products</h3>
              <p className="mt-2 text-sm text-zinc-600">Browse our full collection of campus essentials and merchandise</p>
              <Button to="/products" className="mt-4 w-full" variant="primary">View Products</Button>
            </article>

            <article className="rounded-3xl border-2 border-black bg-gradient-to-br from-zinc-100 to-zinc-50 p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-zinc-50 text-xl font-bold mb-4">
                ℹ️
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">About</h3>
              <p className="mt-2 text-sm text-zinc-600">Learn more about BulldogEx and our mission to serve the campus community</p>
              <Button to="/about" className="mt-4 w-full">Learn More</Button>
            </article>

            <article className="rounded-3xl border-2 border-black bg-gradient-to-br from-zinc-100 to-zinc-50 p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-900 text-zinc-50 text-xl font-bold mb-4">
                👤
              </div>
              <h3 className="text-lg font-semibold text-zinc-900">Account</h3>
              <p className="mt-2 text-sm text-zinc-600">Sign in to your account or create a new one to get started</p>
              <Button to="/auth/signin" className="mt-4 w-full">Sign In</Button>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

export default NotFoundPage
