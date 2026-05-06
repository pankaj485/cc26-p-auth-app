import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiPostRequest } from "../utils/api-calls";
import { generateToastMesage } from "../utils/toast-message";

const inputClass =
  "w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

const labelClass = "text-sm font-medium text-neutral-600";

const ROLES = ["ADMIN", "USER"];
type Role = (typeof ROLES)[number];

const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("USER");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    const payload = { username, email, password, role };

    const res = await apiPostRequest({
      URL: "https://api.freeapi.app/api/v1/users/register",
      payload: JSON.stringify(payload),
    });

    const response: {
      statusCode: number;
      data: unknown;
      message: string;
      success: boolean;
    } = await res?.json();

    if (response === null) {
      return generateToastMesage({
        icon: "error",
        title: "Error",
        message: "Error registering user",
      });
    }

    if (!response.success || response.statusCode >= 400) {
      return generateToastMesage({
        icon: "error",
        title: "Error",
        message: response.message,
      });
    }

    if (
      response.success &&
      response.statusCode >= 200 &&
      response.statusCode < 300
    ) {
      generateToastMesage({
        icon: "success",
        title: "Success",
        message: response.message,
      });

      navigate("/login");
      return;
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="mb-2 text-2xl">Create account</h1>
      <p className="text-neutral-500 text-sm mb-8">
        Sign up to get started today.
      </p>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Username</label>
          <input
            type="text"
            placeholder="pank1"
            minLength={5}
            required
            className={inputClass}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Email</label>
          <input
            type="email"
            placeholder="pank@test.com"
            className={inputClass}
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Password</label>
          <input
            type="password"
            placeholder="********"
            className={inputClass}
            minLength={5}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Role</label>
          <select
            className={inputClass}
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-2 rounded-lg transition-colors text-sm"
        >
          Create account
        </button>

        <p className="text-sm text-center text-neutral-400">
          <span>Already have an account? </span>
          <Link to="/login" className="text-primary font-medium">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export { Register };
