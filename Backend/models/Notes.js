import mongoose from 'mongoose';

const COMPETITIVE_EXAMS = ['JEE', 'NEET', 'CET'];

const noteSchema = new mongoose.Schema(
  {
    board: {
      type: String,
      enum: ['CBSE', 'State Board', 'JEE', 'NEET', 'CET'],
      required: true,
    },
    studentClass: {
      type: String,
      enum: ['Class 10', 'Class 11', 'Class 12', null, ''],
      required: function () {
        return !COMPETITIVE_EXAMS.includes(this.board);
      },
      default: null,
    },
    subject: { type: String, required: true, trim: true },
    chapterNumber: { type: Number, required: true },
    chapterName: { type: String, trim: true, default: '' },
    pages: { type: Number, default: 0 },
    pdfUrl: { type: String, required: true },
    publicId: { type: String, required: true },
  },
  { timestamps: true }
);

const Note = mongoose.models.Note || mongoose.model('Note', noteSchema);
export default Note;
