import { Outlet } from 'react-router-dom';
import banner from '../assets/img/nu_bulldogex_banner.jpg';

const AuthLayout = () => {
  return (
    <section className="min-h-screen w-full relative overflow-hidden flex items-center justify-center">
      {/* Background Banner with Low Opacity */}
      <div className="absolute inset-0 z-0">
        <img
          src={banner}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Glassmorphic Card Container */}
      <div className="relative z-10 w-full h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          {/* Glass Card */}
          <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-3xl shadow-2xl p-8 sm:p-12 hover:bg-white/25 transition-all duration-300">
            <Outlet />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AuthLayout;
