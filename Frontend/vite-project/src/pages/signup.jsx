import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AppContext } from "./AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const empty = {
  name: "",
  email: "",
  password: "",
};

const inputClass =
  "h-12 w-full rounded-lg border border-[#8a8a93] bg-white px-3.5 font-normal outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]";
const labelClass = "grid gap-1.5 text-[15px] font-semibold text-[#1c1c1e]";
const linkClass = "font-bold text-[#c8102e] hover:underline";

export default function SignUp() {
  const navigate = useNavigate();
  const { backendUrl, setIsLoggedin } = useContext(AppContext);

  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, password } = form;
    setLoading(true);
    try {
      const { data } = await axios.post(backendUrl + "/api/auth/signup", {
        name,
        email,
        password,
      });

      if (data.success) {
        toast.success(data.message || "OTP sent to your email!");
        navigate("/verify-email", { state: { email } });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || "Something went wrong during sign up."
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
            Create your account
          </h1>
          <p className="text-base leading-relaxed text-[#52525b]">
            Join Potential Coaching Classes in a minute.
          </p>
        </div>

        <label className={labelClass}>
          Full name
          <input
            type="text"
            name="name"
            placeholder="Student name"
            className={inputClass}
            value={form.name}
            onChange={update}
          />
        </label>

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
          className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Creating account…
            </>
          ) : (
            "Create account"
          )}
        </button>

        <p className="text-center text-[15px] text-[#52525b]">
          Already have an account?{" "}
          <Link to="/signin" className={linkClass}>
            Sign in
          </Link>
        </p>
      </form>
    </main>
  );
}
