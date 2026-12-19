import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AppContext } from './AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const empty = {
  email: '',
  password: '',
};

const inputClass =
  'h-12 w-full rounded-lg border border-[#8a8a93] bg-white px-3.5 text-base font-normal outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e] sm:text-sm';
const labelClass = 'grid gap-1.5 text-[15px] font-semibold text-[#1c1c1e]';
const linkClass = 'font-bold text-[#c8102e] hover:underline';

export default function SignIn() {
  const navigate = useNavigate();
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

    if (!email.trim() || !password) {
      toast.error('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/login', {
        email,
        password,
      });

      if (data.success) {
        setIsLoggedin(true);
        await getUserData();
        toast.success('Signed in successfully!');
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || 'Something went wrong during sign in.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <form
        className="grid w-full max-w-105 gap-5"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <h1 className="mb-2 text-[32px] font-extrabold tracking-tight">
            Sign In To Your Account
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
          className="min-h-13 w-full cursor-pointer rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? 'Signing in...' : 'Sign In'}
        </button>

        <p className="text-center text-[15px] text-[#52525b]">
          Forgot Password ?{' '}
          <Link to="/forgot-password" className={linkClass}>
            Click here!
          </Link>
        </p>
        <p className="text-center text-[15px] text-[#52525b]">
          Don't have account ?{' '}
          <Link to="/signup" className={linkClass}>
            Sign Up!
          </Link>
        </p>
      </form>
    </main>
  );
}
