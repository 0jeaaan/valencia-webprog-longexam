import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import logo from '../../assets/img/nubdexchange_logo.png';

const inputClasses =
  'mt-2 w-full rounded-xl border border-white/40 bg-white/30 backdrop-blur-sm px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-600 focus:border-white/60 focus:bg-white/40';

const actionButtonClassName = 'w-full rounded-xl py-3 text-[11px] tracking-[0.2em]';

const SignUpPage = () => {
  return (
    <>
      <div className="mb-6 text-center">
        <div className="flex items-center justify-center mb-4">
          <img 
            src={logo} 
            alt="BulldogEx" 
            className="h-16 w-16 rounded-full border-2 border-white/50 bg-white/40 object-contain shadow-lg backdrop-blur-sm hover:scale-110 transition-transform duration-300" 
          />
        </div>
        <h1 className="text-2xl font-black tracking-tight text-white drop-shadow-lg">Join BulldogEx</h1>
        <p className="mt-1 text-xs text-white/90 drop-shadow">Create your account to start shopping</p>
      </div>

      <form className="mt-6 space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="text-xs font-semibold text-white drop-shadow">
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="First name"
              autoComplete="given-name"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="last-name" className="text-xs font-semibold text-white drop-shadow">
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Last name"
              autoComplete="family-name"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="text-xs font-semibold text-white drop-shadow">
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="student@email.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="text-xs font-semibold text-white drop-shadow">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            className={inputClasses}
          />
          <p className="mt-1 text-xs leading-4 text-white/80 drop-shadow">
            Use a secure password with letters, numbers, and symbols.
          </p>
        </div>

        <Button type="submit" variant="primary" className={actionButtonClassName}>
          Create Account
        </Button>

        <div className="grid gap-2 pt-1 sm:grid-cols-2">
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Sign Up with Google
          </Button>
          <Button type="button" variant="secondary" className={actionButtonClassName}>
            Sign Up with Apple
          </Button>
        </div>
      </form>

      <div className="mt-6 border-t border-white/20 pt-4 text-xs text-white/90 drop-shadow text-center">
        Already have an account?{' '}
        <Link to="/auth/signin" className="font-semibold text-white transition hover:text-white/80">
          Log In
        </Link>
      </div>
    </>
  );
};

export default SignUpPage;
