import mongoose from 'mongoose';

const pyqSchema = new mongoose.Schema(
  {
    board: {
      type: String,
      enum: ['CBSE', 'State Board'],
      required: true,
    },
    studentClass: {
      type: String,
      enum: ['Class 10', 'Class 11', 'Class 12'],
      required: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
    },
    year: {
      type: Number,
      required: true,
    },
    pages: {
      type: Number,
      default: 0,
    },
    pdfUrl: {
      type: String,
      required: true,
    },
    publicId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Pyq = mongoose.models.Pyq || mongoose.model('Pyq', pyqSchema);
export default Pyq;