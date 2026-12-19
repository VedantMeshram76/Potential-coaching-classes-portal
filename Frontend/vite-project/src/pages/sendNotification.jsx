import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from './AppContext';
import Navbar from '../components/Navbar';

export default function SendNotification() {
  const { backendUrl } = useContext(AppContext);
  const navigate = useNavigate();

  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim()) {
      toast.error('Please write a message first');
      return;
    }

    try {
      setSending(true);
      axios.defaults.withCredentials = true;

      const { data } = await axios.post(
        `${backendUrl}/api/notifications/send`,
        { message }
      );

      if (data.success) {
        const pushed = data.pushStats
          ? ` (${data.pushStats.sentCount}/${data.pushStats.totalDevices} devices notified)`
          : '';
        toast.success(`Notification sent to all students!${pushed}`);
        navigate('/notifications');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Failed to send notification'
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4f5] font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <Navbar />

      {/* Dark Hero Header */}
      <header className="bg-[#18181b] px-6 pt-12 pb-24 text-white">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.14em] text-[#e11d48] uppercase">
            ADMIN
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-[42px]">
            Send a message
          </h1>
          <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#d4d4d8] sm:text-base">
            Your message goes to every student. They will see it in their
            notifications.
          </p>
        </div>
      </header>

      {/* Overlapping White Form Card */}
      <main className="mx-auto -mt-14 max-w-2xl px-4 pb-16 sm:px-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-8"
        >
          {/* Step 1: Write your message */}
          <div>
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c8102e] text-xs font-bold text-white">
                1
              </span>
              <h2 className="text-base font-extrabold text-[#1c1c1e]">
                Write your message
              </h2>
            </div>

            <label className="mb-2 block text-sm font-semibold text-[#1c1c1e]">
              Message to all students
            </label>
            <textarea
              rows={4}
              maxLength={2000}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Unit test on Monday for Class 10 Mathematics, Chapters 1–3."
              className="w-full resize-y rounded-xl border border-[#8a8a93] bg-white p-4 text-[15px] leading-relaxed text-[#1c1c1e] outline-none transition-colors focus:border-[#c8102e]"
            />
            <p className="mt-1.5 text-right text-xs font-medium text-[#71717a]">
              {message.length}/2000
            </p>
          </div>

          {/* Step 2: Live Student Preview */}
          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c8102e] text-xs font-bold text-white">
                2
              </span>
              <h2 className="text-base font-extrabold text-[#1c1c1e]">
                How students will see it
              </h2>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#c8102e] text-base font-extrabold text-white">
                  A
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[15px] font-extrabold text-[#1c1c1e]">
                      Admin
                    </span>
                    <span className="text-xs font-medium text-[#71717a]">
                      Just now
                    </span>
                  </div>

                  <div className="mt-2 rounded-2xl bg-[#fae8eb] px-4 py-3.5 text-[15px] leading-relaxed whitespace-pre-line text-[#1c1c1e]">
                    {message.trim() ? message : 'Your message appears here.'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={sending || !message.trim()}
            className="mt-7 min-h-13 w-full cursor-pointer rounded-xl bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? 'Sending...' : 'Send to all students'}
          </button>
        </form>
      </main>
    </div>
  );
}
