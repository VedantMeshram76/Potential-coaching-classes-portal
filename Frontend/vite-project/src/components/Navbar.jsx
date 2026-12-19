import React, { useState, useContext, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AppContext } from '../pages/AppContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import pc2Logo from '../assets/Pc2Logo.png';

const SECTION_IDS = ['about', 'courses', 'results', 'faculty', 'contact'];

const Navbar = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, opacity: 0 });

  const dropdownRef = useRef(null);
  const mobileStripRef = useRef(null);
  const mobileTabRefs = useRef({});
  const isManualScrollRef = useRef(false);
  const manualScrollTimerRef = useRef(null);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { userData, setUserData, backendUrl, setIsLoggedin } = useContext(AppContext);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine active key for sliding mobile indicator
  const getActiveTabKey = useCallback(() => {
    if (pathname !== '/') return pathname; // '/notes', '/pyqs', '/notifications'
    if (activeSection) return activeSection; // 'about', 'courses', 'results', 'faculty', 'contact'
    return userData ? '/' : '';
  }, [pathname, activeSection, userData]);

  // Measure active tab and slide the indicator bar smoothly
  const updateMobileIndicator = useCallback(() => {
    const strip = mobileStripRef.current;
    const activeKey = getActiveTabKey();
    const activeEl = activeKey ? mobileTabRefs.current[activeKey] : null;

    if (!strip || !activeEl) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    const left = activeEl.offsetLeft + 8;
    const width = Math.max(activeEl.offsetWidth - 16, 16);

    setIndicatorStyle({ left, width, opacity: 1 });

    // Smoothly keep the active tab visible inside the horizontal scroll bar
    const targetScrollLeft =
      activeEl.offsetLeft - strip.clientWidth / 2 + activeEl.offsetWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetScrollLeft),
      behavior: 'smooth',
    });
  }, [getActiveTabKey]);

  useEffect(() => {
    updateMobileIndicator();
    window.addEventListener('resize', updateMobileIndicator);
    return () => window.removeEventListener('resize', updateMobileIndicator);
  }, [updateMobileIndicator]);

  // Scroll-spy for landing page sections (paused briefly during smooth click scroll)
  useEffect(() => {
    if (pathname !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      if (isManualScrollRef.current) return;

      const scrollPosition = window.scrollY + 160;
      let current = '';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = id;
            break;
          }
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Smooth scroll to section without intermediate tab flickering
  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();

    isManualScrollRef.current = true;
    clearTimeout(manualScrollTimerRef.current);
    setActiveSection(sectionId);

    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 800);

    if (pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHomeClick = () => {
    isManualScrollRef.current = true;
    clearTimeout(manualScrollTimerRef.current);
    setActiveSection('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    manualScrollTimerRef.current = setTimeout(() => {
      isManualScrollRef.current = false;
    }, 800);
  };

  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/send-verify-otp`);
      if (data.success) {
        toast.success(data.message || 'Verification OTP sent to your email');
        setDropdownOpen(false);
        navigate('/verify-email');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/auth/logout`);
      if (data.success) {
        setIsLoggedin(false);
        setUserData(false);
        setDropdownOpen(false);
        toast.success('Logged out successfully');
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const initial = userData?.name ? userData.name.charAt(0).toUpperCase() : 'U';

  const getDesktopLinkClass = (path, sectionId = '') => {
    const isActive = sectionId
      ? pathname === '/' && activeSection === sectionId
      : pathname === path && !activeSection;

    return `py-1 transition-colors duration-200 ${
      isActive
        ? 'font-extrabold text-[#c8102e] underline decoration-2 underline-offset-8'
        : 'text-[#1c1c1e] hover:text-[#c8102e] hover:underline'
    }`;
  };

  const getMobileTabClass = (tabKey) => {
    const isActive = getActiveTabKey() === tabKey;

    return `shrink-0 px-3.5 py-2.5 text-[13px] transition-colors duration-300 ${
      isActive
        ? 'font-extrabold text-[#c8102e]'
        : 'font-semibold text-[#52525b] active:text-[#1c1c1e]'
    }`;
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md md:border-black md:bg-white md:shadow-sm">
      {/* Top Row */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 sm:px-6 md:px-10 md:py-3 lg:px-20">
        {/* 1. Brand Identity */}
        <Link
          to="/"
          onClick={handleHomeClick}
          className="flex min-w-0 items-center gap-2.5 lg:gap-3"
        >
          <div className="h-9 w-auto shrink-0 sm:h-11 md:h-12 lg:h-16">
            <img src={pc2Logo} alt="PC2 Logo" className="h-full w-full object-contain" />
          </div>

          <div className="min-w-0 leading-tight md:hidden">
            <span className="block truncate text-[13px] font-extrabold tracking-tight text-[#1c1c1e]">
              Potential
            </span>
            <span className="block truncate text-[11px] font-bold tracking-tight text-[#c8102e]">
              Coaching Classes
            </span>
          </div>

          <h1 className="hidden text-lg font-extrabold tracking-tight md:block lg:text-2xl">
            <span className="text-[#1c1c1e]">Potential</span>{' '}
            <span className="text-[#c8102e]">Coaching Classes</span>
          </h1>
        </Link>

        {/* 2. Desktop Navigation Links */}
        {userData ? (
          <div className="hidden items-center gap-6 text-[15px] font-semibold whitespace-nowrap md:flex lg:gap-9 lg:text-base">
            <Link to="/" onClick={handleHomeClick} className={getDesktopLinkClass('/')}>
              Home
            </Link>
            <Link to="/notes" className={getDesktopLinkClass('/notes')}>Notes</Link>
            <Link to="/pyqs" className={getDesktopLinkClass('/pyqs')}>PYQs</Link>
            <Link to="/notifications" className={getDesktopLinkClass('/notifications')}>Notices</Link>
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, 'contact')}
              className={getDesktopLinkClass('/', 'contact')}
            >
              Contact
            </a>
          </div>
        ) : (
          <div className="hidden items-center gap-6 text-[15px] font-semibold whitespace-nowrap md:flex lg:gap-9 lg:text-base">
            <a
              href="#about"
              onClick={(e) => handleSectionClick(e, 'about')}
              className={getDesktopLinkClass('/', 'about')}
            >
              About
            </a>
            <a
              href="#courses"
              onClick={(e) => handleSectionClick(e, 'courses')}
              className={getDesktopLinkClass('/', 'courses')}
            >
              Courses
            </a>
            <a
              href="#results"
              onClick={(e) => handleSectionClick(e, 'results')}
              className={getDesktopLinkClass('/', 'results')}
            >
              Results
            </a>
          
            <a
              href="#contact"
              onClick={(e) => handleSectionClick(e, 'contact')}
              className={getDesktopLinkClass('/', 'contact')}
            >
              Contact
            </a>
          </div>
        )}

        {/* 3. Right Side: Profile Avatar OR Auth Actions */}
        {userData ? (
          <div className="relative shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-label="Profile menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#c8102e] text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#a50d25] md:h-11 md:w-11 md:text-base"
            >
              {initial}
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-gray-200 bg-white py-2 shadow-lg">
                <div className="border-b border-gray-100 px-4 py-2.5">
                  <p className="truncate text-sm font-bold text-[#1c1c1e]">{userData.name}</p>
                  {userData.email && (
                    <p className="truncate text-xs text-[#52525b]">{userData.email}</p>
                  )}
                </div>

                {!userData.isVerified && (
                  <button
                    type="button"
                    onClick={sendVerificationOtp}
                    className="w-full cursor-pointer px-4 py-2 text-left text-sm font-medium text-[#1c1c1e] hover:bg-gray-50 hover:text-[#c8102e]"
                  >
                    Verify Email
                  </button>
                )}

                <button
                  type="button"
                  onClick={logout}
                  className="w-full cursor-pointer px-4 py-2 text-left text-sm font-semibold text-[#c8102e] hover:bg-[#fdf2f4]"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-4">
            <Link
              to="/signin"
              className={`rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors md:border md:border-[#1c1c1e] md:px-5 md:py-2 md:text-base md:font-semibold ${
                pathname === '/signin'
                  ? 'bg-[#1c1c1e] text-white'
                  : 'text-[#1c1c1e] hover:bg-gray-100'
              }`}
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="rounded-lg bg-[#c8102e] px-3 py-1.5 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#a50d25] md:px-5 md:py-2 md:text-base md:font-semibold"
            >
              Sign Up
            </Link>

            <Link
              to="/admin"
              title="Admin Portal"
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-bold transition-colors md:border-0 md:px-5 md:py-2 md:text-base md:font-semibold ${
                pathname === '/admin'
                  ? 'border-[#c8102e] bg-[#c8102e] text-white'
                  : 'border-gray-200 bg-gray-100 text-[#1c1c1e] hover:bg-gray-200 md:bg-[#1c1c1e] md:text-white md:hover:bg-black'
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="h-3.5 w-3.5 md:hidden"
              >
                <path
                  fillRule="evenodd"
                  d="M9.661 2.237a.531.531 0 0 1 .678 0 11.947 11.947 0 0 0 7.078 2.749.5.5 0 0 1 .479.425c.069.52.104 1.05.104 1.59 0 5.162-3.26 9.563-7.834 11.256a.48.48 0 0 1-.332 0C5.26 16.564 2 12.163 2 7c0-.538.035-1.069.104-1.589a.5.5 0 0 1 .48-.425 11.947 11.947 0 0 0 7.077-2.75Zm4.196 5.954a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                  clipRule="evenodd"
                />
              </svg>
              <span>Admin</span>
            </Link>
          </div>
        )}
      </div>

      {/* Bottom Row (Mobile Only): Horizontally Scrollable Tab Strip with Sliding Indicator */}
      <div
        ref={mobileStripRef}
        className="no-scrollbar relative flex items-center justify-between gap-1 overflow-x-auto border-t border-gray-100 bg-[#fafafa]/80 px-2 md:hidden"
      >
        {userData ? (
          <>
            <Link
              to="/"
              ref={(el) => { mobileTabRefs.current['/'] = el; }}
              onClick={handleHomeClick}
              className={getMobileTabClass('/')}
            >
              Home
            </Link>
            <Link
              to="/notes"
              ref={(el) => { mobileTabRefs.current['/notes'] = el; }}
              className={getMobileTabClass('/notes')}
            >
              Notes
            </Link>
            <Link
              to="/pyqs"
              ref={(el) => { mobileTabRefs.current['/pyqs'] = el; }}
              className={getMobileTabClass('/pyqs')}
            >
              PYQs
            </Link>
            <Link
              to="/notifications"
              ref={(el) => { mobileTabRefs.current['/notifications'] = el; }}
              className={getMobileTabClass('/notifications')}
            >
              Notices
            </Link>
            <a
              href="#contact"
              ref={(el) => { mobileTabRefs.current['contact'] = el; }}
              onClick={(e) => handleSectionClick(e, 'contact')}
              className={getMobileTabClass('contact')}
            >
              Contact
            </a>
          </>
        ) : (
          <>
            <a
              href="#about"
              ref={(el) => { mobileTabRefs.current['about'] = el; }}
              onClick={(e) => handleSectionClick(e, 'about')}
              className={getMobileTabClass('about')}
            >
              About
            </a>
            <a
              href="#courses"
              ref={(el) => { mobileTabRefs.current['courses'] = el; }}
              onClick={(e) => handleSectionClick(e, 'courses')}
              className={getMobileTabClass('courses')}
            >
              Courses
            </a>
            <a
              href="#results"
              ref={(el) => { mobileTabRefs.current['results'] = el; }}
              onClick={(e) => handleSectionClick(e, 'results')}
              className={getMobileTabClass('results')}
            >
              Results
            </a>
          
            <a
              href="#contact"
              ref={(el) => { mobileTabRefs.current['contact'] = el; }}
              onClick={(e) => handleSectionClick(e, 'contact')}
              className={getMobileTabClass('contact')}
            >
              Contact
            </a>
          </>
        )}

        {/* Single Sliding Red Active Indicator */}
        <span
          aria-hidden="true"
          style={{
            transform: `translateX(${indicatorStyle.left}px)`,
            width: `${indicatorStyle.width}px`,
            opacity: indicatorStyle.opacity,
          }}
          className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#c8102e] transition-all duration-300 ease-out"
        />
      </div>
    </nav>
  );
};

export default Navbar;