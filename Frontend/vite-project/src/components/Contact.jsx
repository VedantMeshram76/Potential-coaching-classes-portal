import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const MAP_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1863.2939694049073!2d79.00049023855904!3d20.92889159517366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4992abaead96d%3A0x33b305c899867f53!2sPotential%20coaching%20classes%2CButibori!5e0!3m2!1sen!2sin!4v1797156618181!5m2!1sen!2sin';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xrpgdyyw';

const Contact = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    phone: '',
    studentClass: 'Std 10',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!formData.studentName.trim() || cleanPhone.length !== 10) {
      toast.error('Please enter student name and a valid 10-digit phone number');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        FORMSPREE_ENDPOINT,
        {
          'Student Name': formData.studentName.trim(),
          'Phone Number': `+91 ${cleanPhone}`,
          Class: formData.studentClass,
          _subject: `New Demo Class Enquiry: ${formData.studentName.trim()} (${formData.studentClass})`,
        },
        {
           withCredentials: false,
          headers: {
            Accept: 'application/json',
          },
        }
      );

      if (response.status === 200) {
        toast.success('Demo class request submitted! We will call you back shortly.');
        setFormData({
          studentName: '',
          phone: '',
          studentClass: 'Std 10',
        });
      }
    } catch (error) {
      toast.error(
        error.response?.data?.errors?.[0]?.message ||
          'Could not submit request right now. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full scroll-mt-24 bg-[#1c1c1e] py-12 font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-white sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 px-4 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Heading, Contact Info & Desktop Map */}
        <div className="lg:col-span-6">
          <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Book your free demo class
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#d4d4d8] sm:mt-3 sm:text-base">
            Leave your details and we will call you back.
          </p>

          {/* Institute & Director Details */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 text-xs leading-relaxed text-[#d4d4d8] sm:grid-cols-2 sm:text-sm lg:mt-7 lg:grid-cols-1 lg:gap-2 lg:text-[#a1a1aa]">
            <div className="rounded-lg border border-white/10 bg-[#27272a]/70 px-3.5 py-2.5 lg:border-0 lg:bg-transparent lg:p-0">
              <span className="block text-[10px] font-bold tracking-wider text-[#a1a1aa] uppercase lg:hidden">
                Address
              </span>
              <p className="font-medium text-white lg:font-normal lg:text-[#d4d4d8]">
                Vaibhav Complex, Opp. Bank of India, MIDC, Cidco Road, Butibori - 441108
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#27272a]/70 px-3.5 py-2.5 lg:border-0 lg:bg-transparent lg:p-0">
              <span className="block text-[10px] font-bold tracking-wider text-[#a1a1aa] uppercase lg:hidden">
                Director &amp; Contact
              </span>
              <p>Mr. Avesh Bawla · +91 79724 06720</p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#27272a]/70 px-3.5 py-2.5 lg:border-0 lg:bg-transparent lg:p-0">
              <span className="block text-[10px] font-bold tracking-wider text-[#a1a1aa] uppercase lg:hidden">
                Email
              </span>
              <p className="break-all">potential.coaching.classes.2020@gmail.com</p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#27272a]/70 px-3.5 py-2.5 lg:border-0 lg:bg-transparent lg:p-0">
              <span className="block text-[10px] font-bold tracking-wider text-[#a1a1aa] uppercase lg:hidden">
                Batch Timings
              </span>
              <p>Mon – Sat, 7:00 AM – 8:00 PM</p>
            </div>
          </div>

          {/* Desktop Map Box */}
          <div className="mt-8 hidden aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#27272a] lg:block">
            <iframe
              title="Potential Coaching Classes Location"
              src={MAP_EMBED_URL}
              width="100%"
              height="100%"
              style={{
                width: '100%',
                height: '100%',
                minWidth: '100%',
                minHeight: '100%',
                border: 0,
                display: 'block',
              }}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Right Column: White Enquiry Card */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-5 text-[#1c1c1e] shadow-xl sm:p-7 lg:p-9"
          >
            <div className="space-y-4 sm:space-y-5">
              <div>
                <label
                  htmlFor="studentName"
                  className="mb-1.5 block text-sm font-bold text-[#1c1c1e] sm:mb-2"
                >
                  Student name
                </label>
                <input
                  id="studentName"
                  name="studentName"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.studentName}
                  onChange={handleChange}
                  placeholder="Enter student name"
                  className="h-12 w-full rounded-lg border border-[#d4d4d8] bg-white px-3.5 text-base text-[#1c1c1e] outline-none transition-colors focus:border-[#c8102e] sm:px-4 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-bold text-[#1c1c1e] sm:mb-2"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter 10-digit mobile number"
                  className="h-12 w-full rounded-lg border border-[#d4d4d8] bg-white px-3.5 text-base text-[#1c1c1e] outline-none transition-colors focus:border-[#c8102e] sm:px-4 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="studentClass"
                  className="mb-1.5 block text-sm font-bold text-[#1c1c1e] sm:mb-2"
                >
                  Class
                </label>
                <select
                  id="studentClass"
                  name="studentClass"
                  value={formData.studentClass}
                  onChange={handleChange}
                  className="h-12 w-full rounded-lg border border-[#d4d4d8] bg-white px-3.5 text-base text-[#1c1c1e] outline-none transition-colors focus:border-[#c8102e] sm:px-4 sm:text-sm"
                >
                  <option value="Std 10">Std 10</option>
                  <option value="Std 11">Std 11</option>
                  <option value="Std 12">Std 12</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 min-h-12 w-full cursor-pointer rounded-lg bg-[#c8102e] px-6 py-3 text-base font-bold text-white transition-colors hover:bg-[#a50d25] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
              >
                {loading ? 'Requesting...' : 'Request a call back'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
