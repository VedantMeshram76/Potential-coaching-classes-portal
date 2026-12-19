import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { AppContext } from './AppContext';
import Navbar from '../components/Navbar';

const COMPETITIVE_EXAMS = ['JEE', 'NEET', 'CET'];

const subjectsByClass = {
  'Class 10': ['Science', 'Mathematics'],
  'Class 11': ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  'Class 12': ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
};

const subjectsByExam = {
  JEE: ['Physics', 'Chemistry', 'Mathematics'],
  NEET: ['Physics', 'Chemistry', 'Biology'],
  CET: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
};

const selectClass =
  'h-12 w-full cursor-pointer rounded-xl border border-[#8a8a93] bg-white px-3.5 text-sm font-semibold text-[#1c1c1e] outline-none transition-colors focus:border-[#c8102e]';

export default function Notes() {
  const { backendUrl, userData } = useContext(AppContext);

  const [board, setBoard] = useState('CBSE');
  const [studentClass, setStudentClass] = useState('Class 10');
  const [subject, setSubject] = useState('Science');

  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  const isCompetitive = COMPETITIVE_EXAMS.includes(board);

  const handleBoardChange = (e) => {
    const selectedBoard = e.target.value;
    setBoard(selectedBoard);

    const nextSubjects = COMPETITIVE_EXAMS.includes(selectedBoard)
      ? subjectsByExam[selectedBoard]
      : subjectsByClass[studentClass] || [];

    if (!nextSubjects.includes(subject)) {
      setSubject(nextSubjects[0]);
    }
  };

  const handleClassChange = (e) => {
    const cls = e.target.value;
    setStudentClass(cls);
    const available = subjectsByClass[cls] || [];
    if (!available.includes(subject)) {
      setSubject(available[0]);
    }
  };

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const params = isCompetitive
          ? { board, subject }
          : { board, studentClass, subject };

        const { data } = await axios.get(`${backendUrl}/api/notes`, {
          params,
        });

        if (data.success) {
          setNotes(data.notes || []);
        } else {
          setNotes([]);
        }
      } catch (error) {
        console.error('Error fetching notes:', error);
        toast.error('Failed to load notes');
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [backendUrl, board, studentClass, subject, isCompetitive]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this PDF permanently?')) return;
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.delete(`${backendUrl}/api/notes/${id}`);
      if (data.success) {
        toast.success('Deleted successfully');
        setNotes((prev) => prev.filter((item) => item._id !== id));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed');
    }
  };

  const availableSubjects = isCompetitive
    ? subjectsByExam[board] || []
    : subjectsByClass[studentClass] || [];

  return (
    <div className="min-h-screen bg-white font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <Navbar />

      {/* Dark Hero Header */}
      <header className="bg-[#18181b] px-6 py-12 text-white sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs font-extrabold tracking-[0.14em] text-[#e11d48] uppercase">
              STUDY MATERIAL
            </p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-[42px]">
              Notes
            </h1>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#d4d4d8] sm:text-base">
              Choose your board or entrance exam, class and subject to find the
              chapter notes you need.
            </p>
          </div>

          {/* Admin-only Upload Button */}
          {userData?.role === 'admin' && (
            <Link
              to="/admin/upload-notes"
              className="inline-flex items-center gap-2 rounded-xl bg-[#c8102e] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#a50d25]"
            >
              + Upload
            </Link>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        {/* Dynamic Filter Bar (2 cols for JEE/NEET/CET, 3 cols for Boards) */}
        <section
          className={`mb-10 grid grid-cols-1 gap-4 rounded-2xl border border-gray-200 bg-[#fafafa] p-5 ${
            isCompetitive ? 'sm:grid-cols-2' : 'sm:grid-cols-3'
          }`}
        >
          {/* 1. Board / Exam */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#52525b] uppercase">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8102e] text-[11px] font-bold text-white">
                1
              </span>
              Board / Exam
            </label>
            <select
              value={board}
              onChange={handleBoardChange}
              className={selectClass}
            >
              <optgroup label="School Boards">
                <option value="CBSE">CBSE</option>
                <option value="State Board">State Board</option>
              </optgroup>
              <optgroup label="Competitive Exams">
                <option value="JEE">JEE</option>
                <option value="NEET">NEET</option>
                <option value="CET">CET</option>
              </optgroup>
            </select>
          </div>

          {/* 2. Class (Hidden for JEE / NEET / CET) */}
          {!isCompetitive && (
            <div>
              <label className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#52525b] uppercase">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8102e] text-[11px] font-bold text-white">
                  2
                </span>
                Class
              </label>
              <select
                value={studentClass}
                onChange={handleClassChange}
                className={selectClass}
              >
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
            </div>
          )}

          {/* Subject (Step 2 for Competitive Exams, Step 3 for Boards) */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#52525b] uppercase">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8102e] text-[11px] font-bold text-white">
                {isCompetitive ? '2' : '3'}
              </span>
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className={selectClass}
            >
              {availableSubjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Results Header */}
        <div className="mb-5">
          <h3 className="text-xl font-extrabold tracking-tight text-[#1c1c1e] sm:text-2xl">
            {isCompetitive
              ? `${board} · ${subject} · Notes`
              : `${board} · ${studentClass} · ${subject} · Notes`}
          </h3>
          <p className="mt-1 text-sm text-[#52525b]">
            {loading
              ? 'Loading chapters...'
              : `${notes.length} ${notes.length === 1 ? 'chapter' : 'chapters'}`}
          </p>
        </div>

        {/* Chapter Cards List */}
        {loading ? (
          <div className="rounded-2xl border border-gray-200 p-8 text-center text-sm text-[#52525b]">
            Fetching notes...
          </div>
        ) : notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-[#fafafa] p-10 text-center">
            <p className="text-base font-bold text-[#1c1c1e]">
              No notes uploaded yet
            </p>
            <p className="mt-1 text-sm text-[#52525b]">
              Check back soon for{' '}
              {isCompetitive
                ? `${board} ${subject}`
                : `${board} ${studentClass} ${subject}`}{' '}
              Notes.
            </p>
          </div>
        ) : (
          <div className="space-y-3.5">
            {notes.map((item) => (
              <div
                key={item._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition-colors hover:border-gray-300"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fdf2f4] text-sm font-extrabold text-[#c8102e]">
                    {item.chapterNumber}
                  </div>

                  <div>
                    <h4 className="text-base font-extrabold text-[#1c1c1e]">
                      Chapter {item.chapterNumber}
                      {item.chapterName ? ` – ${item.chapterName}` : ''}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[#52525b]">
                      Notes &middot; PDF
                      {item.pages > 0 ? ` · ${item.pages} pages` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={item.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="rounded-xl bg-[#c8102e] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a50d25]"
                  >
                    Download PDF
                  </a>

                  {userData?.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="cursor-pointer rounded-xl border border-gray-300 px-3.5 py-2.5 text-xs font-bold text-[#52525b] transition-colors hover:border-[#c8102e] hover:text-[#c8102e]"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
