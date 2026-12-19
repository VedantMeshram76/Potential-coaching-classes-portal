import React, { useRef, useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "./AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const VerifyEmail = () => {
  axios.defaults.withCredentials = true;
  const { backendUrl, isLoggedin, userData, getUserData } =
    useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "your email";
  const inputRefs = useRef([]);
  const [loading, setLoading] = useState(false);

  const handelInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handelKeyDown = (e, index) => {
    if (e.key == "Backspace" && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const otpArray = inputRefs.current.map((e) => e.value);
      const otp = otpArray.join("");

      const { data } = await axios.post(backendUrl + "/api/auth/verify-email", {
        code: otp,
      });

      if (data.success) {
        toast.success(data.message);
        try {
          await getUserData?.();
        } catch (err) {
          console.error("getUserData error:", err);
        }
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <form onSubmit={onSubmitHandler} className="grid w-full max-w-105 gap-6">
        <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#fdf2f4]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c8102e"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <rect width="20" height="16" x="2" y="4" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
        </div>

        <div>
          <h1 className="mb-2 text-[32px] font-extrabold tracking-tight">
            Verify your email
          </h1>
          <p className="text-base leading-relaxed text-[#52525b]">
            We sent a 6–digit code to{" "}
            <span className="font-semibold text-[#1c1c1e]">{email}</span>. Enter
            it below to activate your account.
          </p>
        </div>

        <div className="grid gap-2">
          <label className="text-[15px] font-semibold text-[#1c1c1e]">
            Verification code
          </label>
          <div className="grid grid-cols-6 gap-2.5" onPaste={handlePaste}>
            {[...Array(6)].map((_, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                className="h-13 w-full rounded-lg border border-[#8a8a93] bg-white text-center text-lg font-bold text-[#1c1c1e] outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
                ref={(e) => (inputRefs.current[index] = e)}
                onInput={(e) => handelInput(e, index)}
                onKeyDown={(e) => handelKeyDown(e, index)}
              />
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? (
            <>
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Verifying…
            </>
          ) : (
            "Verify email"
          )}
        </button>

        <p className="text-center text-[15px] text-[#52525b]">
          Did not get it?{" "}
          <button
            type="button"
            className="cursor-pointer font-bold text-[#c8102e] hover:underline"
          >
            Resend code
          </button>{" "}
        </p>
      </form>
    </main>
  );
};

export default VerifyEmail;
