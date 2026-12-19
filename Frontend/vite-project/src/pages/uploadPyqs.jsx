import React, { useState, useContext } from 'react';
import { AppContext } from './AppContext';
import Navbar from '../components/Navbar';
import axios from 'axios';
import { toast } from 'react-toastify';

const subjectsByClass = {
  'Class 10': ['Science', 'Mathematics'],
  'Class 11': ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  'Class 12': ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
};

export default function UploadPyqs() {
  const { backendUrl } = useContext(AppContext);

  const [formData, setFormData] = useState({
    board: 'State Board',
    studentClass: 'Class 12',
    subject: 'Physics',
    year: 2025,
    pages: '',
  });
  const [pdfFile, setPdfFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const handleClassChange = (e) => {
    const selectedClass = e.target.value;
    setFormData((prev) => ({
      ...prev,
      studentClass: selectedClass,
      subject: subjectsByClass[selectedClass][0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!pdfFile) {
      toast.error('Please select a PDF file');
      return;
    }

    try {
      setUploading(true);

      const payload = new FormData();
      payload.append('board', formData.board);
      payload.append('studentClass', formData.studentClass);
      payload.append('subject', formData.subject);
      payload.append('year', formData.year);
      payload.append('pages', formData.pages || 0);
      payload.append('pdf', pdfFile);

      axios.defaults.withCredentials = true;
      const { data } = await axios.post(`${backendUrl}/api/pyqs/upload`, payload);

      if (data.success) {
        toast.success('PYQ uploaded successfully!');
        setFormData((prev) => ({
          ...prev,
          year: Number(prev.year) - 1,
          pages: '',
        }));
        setPdfFile(null);
        e.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload PYQ');
    } finally {
      setUploading(false);
    }
  };

  const availableSubjects = subjectsByClass[formData.studentClass] || [];

  return (
    <div className="min-h-screen bg-white font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-[#1c1c1e]">
      <Navbar />

      <main className="mx-auto max-w-xl px-6 py-12">
        <p className="text-xs font-extrabold tracking-[0.14em] text-[#c8102e] uppercase">
          ADMIN
        </p>
        <h1 className="mt-1.5 text-[34px] font-extrabold tracking-tight text-[#1c1c1e]">
          Upload PYQ
        </h1>
        <p className="mt-2 text-base leading-relaxed text-[#52525b]">
          Add a previous year question paper PDF. Students will see it under the
          board, class and subject you choose.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* Board & Class */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
                Board
              </label>
              <select
                value={formData.board}
                onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                className="h-12 w-full rounded-xl border border-[#8a8a93] bg-white px-3.5 text-[15px] font-normal text-[#1c1c1e] outline-none focus:border-[#c8102e]"
              >
                <option value="State Board">State Board</option>
                <option value="CBSE">CBSE</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
                Class
              </label>
              <select
                value={formData.studentClass}
                onChange={handleClassChange}
                className="h-12 w-full rounded-xl border border-[#8a8a93] bg-white px-3.5 text-[15px] font-normal text-[#1c1c1e] outline-none focus:border-[#c8102e]"
              >
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
              Subject
            </label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="h-12 w-full rounded-xl border border-[#8a8a93] bg-white px-3.5 text-[15px] font-normal text-[#1c1c1e] outline-none focus:border-[#c8102e]"
            >
              {availableSubjects.map((subj) => (
                <option key={subj} value={subj}>
                  {subj}
                </option>
              ))}
            </select>
          </div>

          {/* Year & Pages */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
                Exam year
              </label>
              <input
                type="number"
                min="2000"
                max="2030"
                required
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                className="h-12 w-full rounded-xl border border-[#8a8a93] bg-white px-3.5 text-[15px] font-normal text-[#1c1c1e] outline-none focus:border-[#c8102e]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
                Pages{' '}
                <span className="font-normal text-[#52525b]">(optional)</span>
              </label>
              <input
                type="number"
                min="0"
                value={formData.pages}
                onChange={(e) => setFormData({ ...formData, pages: e.target.value })}
                className="h-12 w-full rounded-xl border border-[#8a8a93] bg-white px-3.5 text-[15px] font-normal text-[#1c1c1e] outline-none focus:border-[#c8102e]"
              />
            </div>
          </div>

          {/* PDF file */}
          <div>
            <label className="mb-2 block text-[15px] font-bold text-[#1c1c1e]">
              PDF file
            </label>
            <div className="rounded-xl border border-dashed border-[#8a8a93] bg-[#fafafa] px-4 py-4">
              <input
                type="file"
                accept="application/pdf"
                required
                onChange={(e) => setPdfFile(e.target.files[0])}
                className="w-full cursor-pointer text-sm text-[#1c1c1e] file:mr-3 file:cursor-pointer file:rounded file:border file:border-[#8a8a93] file:bg-[#efefef] file:px-3 file:py-1 file:text-sm file:font-normal file:text-[#1c1c1e] hover:file:bg-[#e4e4e7]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="mt-2 min-h-13 w-full cursor-pointer rounded-xl bg-[#c8102e] text-base font-bold text-white transition-colors hover:bg-[#a50d25] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {uploading ? 'Uploading PYQ...' : 'Upload PYQ'}
          </button>
        </form>
      </main>
    </div>
  );
}