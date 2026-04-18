import { Link } from 'react-router-dom';
import logo from '../assets/img/nubdexchange_logo.png';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Shop',
      links: [
        { label: 'All Products', to: '/products' },
        { label: 'Categories', to: '/products' },
        { label: 'Best Sellers', to: '/products' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', to: '/about' },
        { label: 'Contact', to: '/' },
        { label: 'Careers', to: '/' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', to: '/' },
        { label: 'FAQ', to: '/' },
        { label: 'Shipping Info', to: '/' },
      ],
    },
  ];

  return (
    <footer className="border-t-2 border-blue-900 bg-blue-900 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Main Footer Content */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="BulldogEx" className="h-10 w-10 rounded-full border-2 border-zinc-100 bg-zinc-50 object-contain" />
              <div>
                <p className="text-lg font-bold text-zinc-50">BulldogEx Shop</p>
                <p className="text-xs text-zinc-400">Campus essentials, simple ordering.</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-zinc-300">
              Your one-stop shop for campus uniforms, student essentials, and school merchandise.
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-zinc-50 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-zinc-400 transition hover:text-zinc-50"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-700 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            © 2024 BulldogEx Shop. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link to="/" className="text-xs text-zinc-400 transition hover:text-zinc-50">
              Privacy Policy
            </Link>
            <Link to="/" className="text-xs text-zinc-400 transition hover:text-zinc-50">
              Terms of Service
            </Link>
            <Link to="/" className="text-xs text-zinc-400 transition hover:text-zinc-50">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
