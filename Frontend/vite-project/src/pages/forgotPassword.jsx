import React, { useState, useContext, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from './AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const ForgotPassword = () => {
  const navigate = useNavigate();

  // for email name 
  axios.defaults.withCredentials = true;
  const { backendUrl } = useContext(AppContext);

  const [email, setEmail] = useState('');
  const [newPassword, setnewPassword] = useState('');
  const [isEmailSent, setIsEmailSent] = useState('')
  const [otp, setOtp] = useState('')
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false)
  const [loading, setLoading] = useState(false);

  const onSubmitEmail = async (e) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }

    setLoading(true);
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/forgot-password', {
        email,
      });

      if (data.success) {
        toast.success(data.message || 'Password reset link sent to your email');
     setIsEmailSent(true);
      } else {
        toast.error(data.message);
      }
      data.success && setIsEmailSent(true)
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  // for otp 

  const inputRefs = useRef([]);

  const handelInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handelKeyDown = (e, index) => {
    if (e.key == 'Backspace' && e.target.value === '' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  };

  const onSubmitOtp = async (e)=>{
    e.preventDefault();
    try{
      const otpArray = inputRefs.current.map(e => e.value)
      setOtp(otpArray.join(''))
      setIsOtpSubmitted(true)
    }
    catch(e){
     
    }
  }

  // new password
const onSubmitNewPassword = async (e) => {
  e.preventDefault();
  setLoading(true);
  try {
    const { data } = await axios.post(backendUrl + '/api/auth/reset-password', {
      email,
      code: otp,
      password: newPassword,
    });
    if (data.success) {
      toast.success(data.message);
      navigate('/signin');
    } else {
      toast.error(data.message);
    }
  } catch (e) {
    toast.error(e.response?.data?.message || e.message);
  } finally {
    setLoading(false);
  }
};


  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">

      {!isEmailSent &&
        <form className="grid w-full max-w-105 gap-6" onSubmit={onSubmitEmail}>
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
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <div>
            <h1 className="mb-2 text-[32px] font-extrabold tracking-tight">
              Forgot your password?
            </h1>
            <p className="text-base leading-relaxed text-[#52525b]">
              Enter the email linked to your account and we will send you a link to
              reset it.
            </p>
          </div>

          <label className="grid gap-2 text-[15px] font-semibold text-[#1c1c1e]">
            Email
            <input
              type="email"
              placeholder="[you@example.com]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 w-full rounded-lg border border-[#8a8a93] bg-white px-3.5 text-base font-normal text-[#1c1c1e] placeholder:text-[#71717a] outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="min-h-13 w-full cursor-pointer rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:opacity-60"
          >
            {loading ? 'Sending link…' : 'Send reset link'}
          </button>

          <p className="text-center text-[15px]">
            <Link
              to="/signin"
              className="font-bold text-[#c8102e] hover:underline"
            >
              ← Back to sign in
            </Link>
          </p>
        </form>}

      {/* otp input form */}
      {!isOtpSubmitted && isEmailSent &&
        <form onSubmit={onSubmitOtp} className="grid w-full max-w-105 gap-6">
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
              Reset Password OTP
            </h1>
            <p className="text-base leading-relaxed text-[#52525b]">
              We sent a 6–digit code to [you@example.com]. Enter it below to
              reset your password.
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
            className="min-h-13 w-full cursor-pointer rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25]"
          >
            Submit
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
        </form>}

      {/* new Password form  */}
      {isOtpSubmitted && isEmailSent &&
        <form className="grid w-full max-w-105 gap-6" onSubmit={onSubmitNewPassword}>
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
              <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>

          <div>
            <h1 className="mb-2 text-[32px] font-extrabold tracking-tight">
              New PAsssword
            </h1>
            <p className="text-base leading-relaxed text-[#52525b]">
              Enter the new Password below
            </p>
          </div>

          <label className="grid gap-2 text-[15px] font-semibold text-[#1c1c1e]">
            Email
            <input
              type="password"
              placeholder="Password"
              value={newPassword}
              onChange={(e) => setnewPassword(e.target.value)}
              required
              className="h-12 w-full rounded-lg border border-[#8a8a93] bg-white px-3.5 text-base font-normal text-[#1c1c1e] placeholder:text-[#71717a] outline-none focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#c8102e]"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="min-h-13 w-full cursor-pointer rounded-lg bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:opacity-60"
          >
            {loading ? 'Submitting' : 'Submit'}
          </button>

          <p className="text-center text-[15px]">
            <Link
              to="/signin"
              className="font-bold text-[#c8102e] hover:underline"
            >
              ← Back to sign in
            </Link>
          </p>
        </form>}
    </main>
  );
};

// 

export default ForgotPassword;