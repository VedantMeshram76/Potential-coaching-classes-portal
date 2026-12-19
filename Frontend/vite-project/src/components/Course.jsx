import React from 'react';

const courses = [
  {
    grade: 'STD 10',
    title: 'Board Foundation',
    description:
      'Strong fundamentals across Maths, Science, English, and Social Science (State Board & CBSE) with chapter-wise tests, PYQs, and personal doubt-solving.',
  },
  {
    grade: 'STD 11',
    title: 'Science and Commerce',
    description:
      'Strong conceptual foundation in Physics, Chemistry, Mathematics, and Biology (PCM/PCB) for State Board & CBSE, bridging the jump from Class 10 with regular tests.',
  },
  {
    grade: 'STD 12',
    title: 'Boards and Entrance',
    description:
      'Dual-track preparation for Class 12 Boards alongside MHT-CET, JEE, and NEET with mock tests, speed-accuracy drills, and personal mentoring.',
  },
];

const Courses = () => {
  return (
    <section
      id="courses"
      className="w-full scroll-mt-24 bg-[#f5f5f5] py-14 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-7 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <h2 className="text-[28px] font-extrabold tracking-tight text-[#1c1c1e] sm:text-4xl">
              Our courses
            </h2>
            <p className="mt-2 text-sm text-[#52525b] sm:mt-2.5 sm:text-base">
              Focused preparation for every stage, matched to your board syllabus.
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#71717a] md:hidden">
            Swipe →
          </span>
        </div>

        {/* Horizontal Swipe Carousel on Mobile, 3-Column Grid on Desktop */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {courses.map((course, index) => (
            <div
              key={index}
              className="flex w-[84%] shrink-0 snap-center flex-col justify-between rounded-xl border border-[#e4e4e7] bg-white p-6 transition-shadow duration-200 hover:shadow-md sm:w-[65%] sm:p-7 md:w-auto"
            >
              <div>
                <p className="mb-2.5 text-xs font-bold tracking-wider text-[#c8102e] uppercase">
                  {course.grade}
                </p>
                <h3 className="mb-3 text-xl font-extrabold tracking-tight text-[#1c1c1e]">
                  {course.title}
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-[#52525b]">
                  {course.description}
                </p>
              </div>

              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1c1c1e] transition-colors hover:text-[#c8102e]"
                >
                  <span>Enquire now</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;