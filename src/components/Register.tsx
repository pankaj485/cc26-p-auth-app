import { Link } from "react-router";

const inputClass =
  "w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

const labelClass = "text-sm font-medium text-neutral-600";

const Register = () => {
  return (
    <div className="max-w-md mx-auto">
      <h1 className="mb-2">Create account</h1>
      <p className="text-neutral-400 text-sm mb-8">
        Sign up to get started today.
      </p>
      <form className="bg-white rounded-xl shadow-sm border border-neutral-200 p-8 flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Full name</label>
          <input type="text" placeholder="John Doe" className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Password</label>
          <input type="password" placeholder="••••••••" className={inputClass} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Confirm password</label>
          <input type="password" placeholder="••••••••" className={inputClass} />
        </div>
        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-2 rounded-lg transition-colors text-sm"
        >
          Create account
        </button>
        <p className="text-sm text-center text-neutral-400">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export { Register };
