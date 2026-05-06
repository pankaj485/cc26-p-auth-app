import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { apiPostRequest } from "../utils/api-calls";
import { generateToastMesage } from "../utils/toast-message";
import { useAuth } from "../context/AuthContext";
import type { AuthData } from "../context/AuthContext";

const inputClass =
  "w-full border border-neutral-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent";

const labelClass = "text-sm font-medium text-neutral-600";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();

    const payload = { username, password };

    const res = await apiPostRequest({
      URL: "https://api.freeapi.app/api/v1/users/login",
      payload: JSON.stringify(payload),
    });

    if (res === null) {
      return generateToastMesage({
        icon: "error",
        title: "Error",
        message: "Error logging in",
      });
    }

    const response: {
      statusCode: number;
      data: AuthData;
      message: string;
      success: boolean;
    } = await res.json();

    if (!response.success || response.statusCode >= 400) {
      return generateToastMesage({
        icon: "error",
        title: "Error",
        message: response.message,
      });
    }

    login(response.data);

    generateToastMesage({
      icon: "success",
      title: "Success",
      message: response.message,
    });

    navigate("/profile");
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="mb-2">Welcome back</h1>
      <p className="text-neutral-400 text-sm mb-8">
        Enter your credentials to access your account.
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow-sm border border-neutral-200 p-8 flex flex-col gap-5"
      >
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Username</label>
          <input
            type="text"
            placeholder="pank1"
            required
            className={inputClass}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass}>Password</label>
          <input
            type="password"
            placeholder="********"
            required
            className={inputClass}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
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
