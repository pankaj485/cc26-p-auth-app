import { Link } from "react-router";

const inputClass =
  "w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

const labelClass = "text-sm font-medium text-neutral-600";

const Login = () => {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="mb-2">Welcome back</h1>
      <p className="text-neutral-400 text-sm mb-8">
        Enter your credentials to access your account.
      </p>
      <form className="bg-white rounded-xl shadow-sm border border-neutral-200 p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <label className={labelClass}>Password</label>
            <a href="#" className="text-xs text-primary hover:text-primary-hover">
              Forgot password?
            </a>
          </div>
          <input type="password" placeholder="••••••••" className={inputClass} />
        </div>
        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-2 rounded-lg transition-colors text-sm"
        >
          Login
        </button>
        <p className="text-sm text-center text-neutral-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary font-medium">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export { Login };
