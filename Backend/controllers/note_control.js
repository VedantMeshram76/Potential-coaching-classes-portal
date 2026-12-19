import cloudinary from "../config/cloudinary.js";
import Note from "../models/Notes.js";

const COMPETITIVE_EXAMS = ["JEE", "NEET", "CET"];

const uploadPdfToCloudinary = (fileBuffer, originalName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "potential-coaching/notes",
        resource_type: "raw",
        public_id: `${Date.now()}-${originalName.replace(/\s+/g, "_")}`,
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    uploadStream.end(fileBuffer);
  });
};

export const uploadNote = async (req, res) => {
  try {
    const { board, studentClass, subject, chapterNumber, chapterName, pages } = req.body;
    const isCompetitive = COMPETITIVE_EXAMS.includes(board);

    if (!req.file) {
      return res.status(400).json({ success: false, message: "PDF file is required" });
    }

    if (!board || !subject || !chapterNumber || (!isCompetitive && !studentClass)) {
      return res.status(400).json({ success: false, message: "All required fields must be filled" });
    }

    const cloudResult = await uploadPdfToCloudinary(req.file.buffer, req.file.originalname);

    const note = await Note.create({
      board,
      studentClass: isCompetitive ? null : studentClass,
      subject,
      chapterNumber: Number(chapterNumber),
      chapterName: isCompetitive ? "" : (chapterName || "").trim(),
      pages: Number(pages) || 0,
      pdfUrl: cloudResult.secure_url,
      publicId: cloudResult.public_id,
      uploadedBy: req.userId,
    });

    res.status(201).json({
      success: true,
      message: "Notes uploaded successfully",
      note,
    });
  } catch (error) {
    console.error("Error in uploadNote:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNotes = async (req, res) => {
  try {
    const { board, studentClass, subject } = req.query;
    const filter = {};

    if (board) filter.board = board;
    if (studentClass) filter.studentClass = studentClass;
    if (subject) filter.subject = subject;

    const notes = await Note.find(filter).sort({ chapterNumber: 1 });

    res.status(200).json({
      success: true,
      notes,
    });
  } catch (error) {
    console.error("Error in getNotes:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }

    await cloudinary.uploader.destroy(note.publicId, { resource_type: "raw" });
    await note.deleteOne();

    res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleteNote:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
