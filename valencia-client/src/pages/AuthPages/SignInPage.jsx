import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import logo from '../../assets/img/nubdexchange_logo.png';

const inputClasses =
  'mt-2 w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-sm px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-600 focus:border-white/60 focus:bg-white/40';

const actionButtonClassName = 'w-full rounded-xl py-3 text-[11px] tracking-[0.2em]';

const SignInPage = () => {
  return (
    <>
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center mb-6">
          <img 
            src={logo} 
            alt="BulldogEx" 
            className="h-20 w-20 rounded-full border-2 border-white/50 bg-white/40 object-contain shadow-lg backdrop-blur-sm hover:scale-110 transition-transform duration-300" 
          />
        </div>
        <h1 className="text-3xl font-black tracking-tight text-white drop-shadow-lg">Welcome Back</h1>
        <p className="mt-2 text-sm text-white/90 drop-shadow">Sign in to your BulldogEx account</p>
      </div>

      <form className="mt-8 space-y-5">
        <div>
          <label htmlFor="signin-email" className="text-sm font-semibold text-white drop-shadow">
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="student@email.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="signin-password" className="text-sm font-semibold text-white drop-shadow">
            Password
          </label>
          <input
            id="signin-password"
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            className={inputClasses}
          />
          <p className="mt-2 text-xs leading-5 text-white/80 drop-shadow">
            It must be a combination of minimum 8 letters, numbers, and symbols.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 text-sm">
          <label className="flex items-center gap-2 text-white/90 drop-shadow cursor-pointer">
            <input type="checkbox" className="h-4 w-4 rounded border-white/40 accent-white" />
            <span>Remember me</span>
          </label>
          <button type="button" className="font-semibold text-white/90 transition hover:text-white drop-shadow">
            Forgot Password?
          </button>
        </div>

        <Button type="submit" variant="primary" className={actionButtonClassName}>
          Log In
        </Button>

        <div className="grid gap-3 pt-2 sm:grid-cols-2">
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Log In with Google
          </Button>
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Log In with Apple
          </Button>
        </div>
      </form>

      <div className="mt-8 border-t border-white/20 pt-6 text-sm text-white/90 drop-shadow text-center">
        No account yet?{' '}
        <Link to="/auth/signup" className="font-semibold text-white transition hover:text-white/80">
          Sign Up
        </Link>
      </div>
    </>
  );
};

export default SignInPage;
