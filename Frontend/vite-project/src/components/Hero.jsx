import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AppContext } from '../pages/AppContext';
import hero_img from '../assets/hero_img.jpg';

const stats = [
  { value: '7+', label: 'Years of teaching' },
  { value: '500+', label: 'Students taught' },
  { value: '99%', label: 'Board result' },
  { value: '20+', label: 'Toppers and distinctions' },
];

const Hero = () => {
  const { userData } = useContext(AppContext);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        toast.success('App installed successfully!');
      }
      setDeferredPrompt(null);
    } else {
      toast.info(
        'To install on desktop, click the install icon in your browser address bar or menu (⋮) → "Install app".'
      );
    }
  };

  return (
    <section className="w-full font-['Plus_Jakarta_Sans',system-ui,sans-serif]">
      {/* Top Dark Hero Banner */}
      <div className="bg-[#1c1c1e] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-16 md:px-20 md:py-24 lg:grid-cols-2">
          {/* Left Column: Text & CTA */}
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-bold tracking-[0.14em] text-[#ff5a6e] uppercase">
              CLASSES 10TH · 11TH · 12TH
            </p>

            <h1 className="mb-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Unlock your potential. Score higher in every board exam.
            </h1>

            <p className="mb-8 text-base leading-relaxed text-[#d4d4d8] sm:text-lg">
              Small batches, experienced teachers, weekly tests and personal
              attention for students of Std 10 to 12.
            </p>

            {userData ? (
              <Link
                to="/notes"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#c8102e] px-7 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#a50d25]"
              >
                Explore Notes & PYQs
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleInstallClick}
                className="hidden min-h-12 cursor-pointer items-center justify-center rounded-md bg-[#c8102e] px-7 py-3 text-sm font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#a50d25] md:inline-flex"
              >
                Get The App
              </button>
            )}
          </div>

          {/* Right Column: Classroom Image Card */}
          <div className="w-full">
            <div className="aspect-4/3 w-full overflow-hidden rounded-xl border border-white/10 bg-[#2c2c30] shadow-xl">
              <img
                src={hero_img}
                alt="Students studying in classroom"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Crimson Stats Strip */}
      <div className="bg-[#c8102e] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-8 text-center md:grid-cols-4 md:px-20">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {stat.value}
              </span>
              <span className="mt-1 text-xs font-medium text-white/90 sm:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
