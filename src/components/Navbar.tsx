import { NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import { apiPostRequest } from "../utils/api-calls";

const Navbar = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-white"
        : "text-neutral-600 hover:bg-neutral-100"
    }`;

  const handleLogout = async () => {
    await apiPostRequest({
      URL: "https://api.freeapi.app/api/v1/users/logout",
      token: auth?.accessToken,
    });
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="text-lg font-semibold text-primary">AuthApp</span>
        <div className="flex items-center gap-1">
          {auth ? (
            <>
              <NavLink to="/profile" className={navLinkClass}>
                Profile
              </NavLink>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg text-sm font-medium text-danger hover:bg-danger-light transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/register" className={navLinkClass}>
                Register
              </NavLink>
              <NavLink to="/login" className={navLinkClass}>
                Login
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export { Navbar };
