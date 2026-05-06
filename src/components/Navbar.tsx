import { NavLink } from "react-router";

const Navbar = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-white"
        : "text-neutral-600 hover:bg-neutral-100"
    }`;

  return (
    <nav className="bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="text-lg font-semibold text-primary">AuthApp</span>
        <div className="flex items-center gap-1">
          <NavLink to="/register" className={navLinkClass}>
            Register
          </NavLink>
          <NavLink to="/login" className={navLinkClass}>
            Login
          </NavLink>
          <NavLink to="/profile" className={navLinkClass}>
            Profile
          </NavLink>
          <button className="px-4 py-2 rounded-lg text-sm font-medium text-danger hover:bg-danger-light transition-colors">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export { Navbar };
