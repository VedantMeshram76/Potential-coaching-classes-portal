import React, { useContext, useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { AppContext } from './AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const empty = {
  email: "",
  password: "",
};

const inputClass =
  "h-12 w-full rounded-lg border border-[#8a8a93] bg-white px-3.5 font-normal outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]";
const labelClass = "grid gap-1.5 text-[15px] font-semibold text-[#1c1c1e]";
const linkClass = "font-bold text-[#c8102e] hover:underline";

export default function SignIn() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get('redirect') || '/admin/upload-notes';

  const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);

  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = form;

    try {
      setLoading(true);
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(backendUrl + '/api/auth/login', {
        email,
        password,
      });

      if (data.success) {
        setIsLoggedin(true);
        await getUserData();

        // Check role from login response (fallback to check-auth if login doesn't return user)
        let role = data.user?.role;
        if (!role) {
          const authRes = await axios.get(backendUrl + '/api/auth/check-auth');
          role = authRes.data?.user?.role;
        }

        if (role === 'admin') {
          toast.success("Admin verified! Welcome back.");
          navigate(redirectTo);
        } else {
          toast.error("Access denied. You do not have admin privileges.");
          navigate('/');
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Something went wrong during sign in.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <form className="grid w-full max-w-105 gap-5" onSubmit={handleSubmit} noValidate>
        <div>
          <h1 className="mb-2 text-[32px] font-extrabold tracking-tight">
            Admin Access Only !
          </h1>
          <p className="text-base leading-relaxed text-[#52525b]">
            Welcome Back !!
          </p>
        </div>

        <label className={labelClass}>
          Email
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className={inputClass}
            value={form.email}
            onChange={update}
          />
        </label>

        <label className={labelClass}>
          Password
          <input
            type="password"
            name="password"
            className={inputClass}
            value={form.password}
            onChange={update}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="min-h-13 w-full cursor-pointer rounded-lg bg-[#c8102e] text-base font-bold text-white hover:bg-[#a50d25] transition-colors disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <p className="text-center text-[15px] text-[#52525b]">
          Forgot Password ?{" "}
          <Link to="/forgot-password" className={linkClass}>
            Click here!
          </Link>
        </p>
      </form>
    </main>
  );
}