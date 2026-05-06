import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import type { User } from "../context/AuthContext";
import { apiGetRequest } from "../utils/api-calls";
import { generateToastMesage } from "../utils/toast-message";

const Profile = () => {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState<User>(auth!.user);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCurrentUser = async () => {
      const res = await apiGetRequest({
        URL: "https://api.freeapi.app/api/v1/users/current-user",
        token: auth!.accessToken,
      });

      if (res === null) {
        setLoading(false);
        return;
      }

      const response: {
        statusCode: number;
        data: User;
        message: string;
        success: boolean;
      } = await res.json();

      if (response.statusCode === 401 || !response.success) {
        generateToastMesage({
          icon: "error",
          title: "Error",
          message:
            response.statusCode === 401
              ? "Invalid user details. Please try loggin in again"
              : "Something went wrong while getting user data. Please login again",
        });

        logout();
        navigate("/login");
        return;
      }

      setUser(response.data);
      setLoading(false);
    };

    fetchCurrentUser();
  }, []);

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const initial = user.username.charAt(0).toUpperCase();

  if (loading) {
    return (
      <div className="max-w-lg mx-auto">
        <p className="text-neutral-400 text-sm">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="mb-2">Profile</h1>
      <p className="text-neutral-400 text-sm mb-8">Your account information.</p>
      <div className="bg-white rounded-xl shadow-sm border border-neutral-200 p-8">
        <div className="flex items-center gap-5 mb-8">
          <div className="w-16 h-16 rounded-full bg-primary-light flex items-center justify-center text-2xl font-semibold text-primary">
            {initial}
          </div>
          <div>
            <p className="font-semibold text-neutral-800">{user.username}</p>
            <p className="text-sm text-neutral-400">{user.email}</p>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Username
            </span>
            <span className="text-sm text-neutral-800">{user.username}</span>
          </div>
          <div className="h-px bg-neutral-100" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Email
            </span>
            <span className="text-sm text-neutral-800">{user.email}</span>
          </div>
          <div className="h-px bg-neutral-100" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Role
            </span>
            <span className="text-sm text-neutral-800">{user.role}</span>
          </div>
          <div className="h-px bg-neutral-100" />
          <div className="flex flex-col gap-1">
            <span className="text-xs font-medium text-neutral-400 uppercase tracking-wide">
              Member since
            </span>
            <span className="text-sm text-neutral-800">{memberSince}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export { Profile };
