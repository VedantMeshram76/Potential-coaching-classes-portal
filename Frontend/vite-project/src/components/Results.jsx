import React, { useState } from 'react';
import image1 from '../assets/img_1.png';
import image2 from '../assets/img_2.png';
import image3 from '../assets/img_3.png';
import image4 from '../assets/img_4.png';
import allStudentsPoster from '../assets/all_results.png';

const achievements = [
  {
    name: 'Rajat Jaiswal',
    score: '97 %ile',
    exam: 'IMU-CET',
    grade: 'Std XII · Science',
    year: '2024',
    quote:
      'The structured mock tests and personal doubt-clearing sessions completely changed how I approached Physics and Math.',
    photo: image1,
    imgPosition: 'object-[center_15%]',
  },
  {
    name: 'Snehal Pachade',
    score: '95.4 %',
    exam: 'CBSE X',
    grade: 'Std X · CBSE',
    year: '2025',
    quote:
      'Consistent weekly feedback helped me identify my weak spots early and build genuine exam confidence.',
    photo: image2,
    imgPosition: 'object-[center_15%]',
  },
  {
    name: 'Kashish Kature',
    score: '93.60 %ile',
    exam: 'X Boards',
    grade: 'Std XII · Science',
    year: '2024',
    quote:
      'Instead of rote memorization, every concept was taught from first principles. That made all the difference on exam day.',
    photo: image4,
    imgPosition: 'object-[center_15%]',
  },
  {
    name: 'Parth Khante',
    score: '94.5 %',
    exam: 'CBSE X ',
    grade: 'Std X',
    year: '2024',
    quote:
      'The teachers genuinely care about every student’s progress. Regular revision tests kept me consistent throughout the year.',
    photo: image3,
    imgPosition: 'object-[center_15%]',
  },
];

const Results = () => {
  const [isPosterOpen, setIsPosterOpen] = useState(false);

  return (
    <section
      id="results"
      className="w-full scroll-mt-24 bg-[#fafafa] py-16 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e] sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e4e7] bg-white px-3 py-1 text-xs font-semibold tracking-wide text-[#52525b] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Hall of Fame
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1c1c1e] sm:text-4xl">
              Results that speak for themselves
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52525b] sm:text-base">
              Meet our top scorers and hear about their preparation journey.
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#71717a] sm:hidden">
            Swipe to read →
          </span>
        </div>

        {/* Mobile Swipe Carousel -> 2-Column Editorial Portrait + Testimonial Cards */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-1 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-2">
          {achievements.map((student, index) => (
            <article
              key={index}
              className="group relative flex w-[85%] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-[#e4e4e7]/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#d4d4d8] hover:shadow-lg sm:w-auto sm:flex-row"
            >
              {/* Left / Top: Tall Portrait Frame so faces never crop on mobile */}
              <div className="relative h-72 w-full shrink-0 overflow-hidden bg-[#f4f4f5] sm:h-auto sm:min-h-60 sm:w-44 md:w-48">
                {student.photo ? (
                  <img
                    src={student.photo}
                    alt={student.name}
                    className={`h-full w-full object-cover ${
                      student.imgPosition || 'object-top'
                    } transition-transform duration-500 group-hover:scale-105`}
                  />
                ) : (
                  <div className="flex h-full min-h-47.5 w-full flex-col items-center justify-center gap-1.5 bg-linear-to-br from-zinc-100 to-zinc-200/80 p-4 text-center text-[#71717a]">
                    <svg
                      className="h-8 w-8 text-zinc-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                      />
                    </svg>
                    <span className="text-[11px] font-semibold tracking-wide uppercase">
                      Topper Photo
                    </span>
                  </div>
                )}

                {/* Subtle bottom gradient on mobile for crisp badge readability without covering face */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-black/45 to-transparent sm:hidden"
                  aria-hidden="true"
                />

                {/* Mobile Floating Exam Badge (Top-Right) */}
                {student.exam && (
                  <span className="absolute top-3 right-3 rounded-md bg-[#1c1c1e]/85 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white uppercase backdrop-blur-xs sm:hidden">
                    {student.exam}
                  </span>
                )}

                {/* Mobile Floating Score Badge (Bottom-Left) */}
                <div className="absolute bottom-3 left-3 inline-flex items-baseline gap-1 rounded-lg bg-white/95 px-2.5 py-1 shadow-sm backdrop-blur-xs sm:hidden">
                  <span className="text-sm font-extrabold text-emerald-700">
                    {student.score}
                  </span>
                </div>
              </div>

              {/* Right / Bottom: Score Pill, Exam Badge, Quote & Student Details */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  {/* Desktop Score + Exam Badges & Quote Icon */}
                  <div className="mb-3.5 hidden items-center justify-between gap-2 sm:flex">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-baseline rounded-lg bg-emerald-50 px-3 py-1 text-sm font-extrabold text-emerald-700 ring-1 ring-emerald-500/20 ring-inset">
                        {student.score}
                      </span>

                      {student.exam && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#f4f4f5] px-2.5 py-1 text-xs font-bold tracking-wide text-[#27272a] uppercase ring-1 ring-[#e4e4e7] ring-inset">
                          <svg
                            className="h-3.5 w-3.5 text-emerald-600"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4.5 12.75l6 6 9-13.5"
                            />
                          </svg>
                          {student.exam}
                        </span>
                      )}
                    </div>

                    <svg
                      className="h-6 w-6 shrink-0 text-[#e4e4e7] transition-colors duration-300 group-hover:text-emerald-200"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>

                  {/* Student Testimonial Quote */}
                  <blockquote className="text-sm leading-relaxed font-medium text-[#27272a]">
                    “{student.quote}”
                  </blockquote>
                </div>

                {/* Student Name & Batch Footer */}
                <div className="mt-5 border-t border-[#f4f4f5] pt-3.5">
                  <h3 className="text-base font-extrabold text-[#1c1c1e]">
                    {student.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#71717a]">
                    {student.grade} · Batch of {student.year}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Single Combined Poster Section for All Other Students */}
        <div className="mt-14 rounded-3xl border border-[#e4e4e7] bg-white p-4 shadow-xs sm:mt-20 sm:p-8">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:mb-7 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-xl font-extrabold tracking-tight text-[#1c1c1e] sm:text-2xl">
                Our 10th &amp; 12th Board Achievers
              </h3>
              <p className="mt-1 text-xs text-[#71717a] sm:text-sm">
                Consistent results across Std 10th, Std 12th, JEE &amp; MHT-CET
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsPosterOpen(true)}
              className="w-fit cursor-pointer rounded-lg border border-[#e4e4e7] bg-[#fafafa] px-3 py-1.5 text-xs font-bold text-[#1c1c1e] transition-colors hover:bg-[#f4f4f5]"
            >
              Tap to view full screen ⤢
            </button>
          </div>

          {/* Responsive Single Poster Frame */}
          <div
            onClick={() => setIsPosterOpen(true)}
            className="mx-auto max-w-4xl cursor-zoom-in overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white shadow-sm"
          >
            <img
              src={allStudentsPoster}
              alt="Potential Coaching Classes 10th and 12th Result Achievers"
              className="block h-auto w-full object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal (Great for Mobile Pinch/Zoom) */}
      {isPosterOpen && (
        <div
          onClick={() => setIsPosterOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setIsPosterOpen(false)}
              aria-label="Close full screen view"
              className="fixed top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#1c1c1e] text-lg font-bold text-white shadow-lg hover:bg-[#c8102e]"
            >
              ✕
            </button>
            <img
              src={allStudentsPoster}
              alt="Potential Coaching Classes Full Result Poster"
              className="block h-auto w-full rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Results;
