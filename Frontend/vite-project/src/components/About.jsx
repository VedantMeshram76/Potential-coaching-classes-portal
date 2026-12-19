import React from 'react';
import director from '../assets/director.png';

const highlights = [
    'Small batches for personal attention',
    'Regular doubt–solving sessions',
    'Weekly tests with performance reports',
    'Parent–teacher meetings every term',
];

const About = () => {
    return (
        <section
            id="about"
            className="w-full bg-white py-20 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]"
        >
            <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:px-12 lg:grid-cols-12">
                {/* Left Column: Photo Card & Director Name */}
                <div className="lg:col-span-6">
                    <div className="aspect-4/3 w-full overflow-hidden rounded-2xl border border-[#e4e4e7] bg-[#e4e4e7] shadow-sm">
                        <img
                            src={director}
                            alt="Director - Er. Avesh Bawla"
                            className="h-full w-full object-cover object-top"
                        />
                    </div>
                    <div className="mt-4 flex items-center gap-2.5 px-1">
                        <span className="h-5 w-1 rounded-full bg-[#c8102e]" aria-hidden="true" />
                        <p className="text-base font-extrabold tracking-tight text-[#1c1c1e] sm:text-lg">
                            Director – Er. Avesh Bawla
                        </p>
                    </div>
                </div>

                {/* Right Column: Story & Highlights */}
                <div className="lg:col-span-6">
                    <h2 className="text-3xl leading-[1.15] font-extrabold tracking-tight text-[#1c1c1e] sm:text-4xl lg:text-[42px]">
                        About Potential Coaching Classes
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-[#52525b]">
                        Founded in 2020 with a single batch and a clear mission, Potential Coaching Classes began with the belief that every student can excel when taught with clarity and care. Over the past decade, we have focused on building deep conceptual understanding rather than rote memorization—combining small batch sizes, personal mentorship, and disciplined exam practice so every learner walks into board and entrance exams with confidence.
                    </p>

                    <ul className="mt-6 space-y-3.5 text-base font-semibold text-[#1c1c1e]">
                        {highlights.map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span
                                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#c8102e]"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default About;
