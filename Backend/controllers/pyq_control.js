import cloudinary from "../config/cloudinary.js";
import Pyq from "../models/pyq.js";

const uploadPdfToCloudinary = (fileBuffer, originalName) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "potential-coaching/pyqs",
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

// POST /api/pyqs/upload (Admin only)
export const uploadPyq = async (req, res) => {
  try {
    const { board, studentClass, subject, year, pages } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: "PDF file is required" });
    }

    if (!board || !studentClass || !subject || !year) {
      return res.status(400).json({
        success: false,
        message: "Board, class, subject, and year are required",
      });
    }

    const cloudResult = await uploadPdfToCloudinary(req.file.buffer, req.file.originalname);

    const pyq = await Pyq.create({
      board,
      studentClass,
      subject,
      year: Number(year),
      pages: Number(pages) || 0,
      pdfUrl: cloudResult.secure_url,
      publicId: cloudResult.public_id,
    });

    res.status(201).json({
      success: true,
      message: "PYQ uploaded successfully",
      pyq,
    });
  } catch (error) {
    console.error("Error in uploadPyq:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/pyqs?board=State+Board&studentClass=Class+12&subject=Physics
export const getPyqs = async (req, res) => {
  try {
    const { board, studentClass, subject } = req.query;
    const filter = {};

    if (board) filter.board = board;
    if (studentClass) filter.studentClass = studentClass;
    if (subject) filter.subject = subject;

    // Sort newest exam year first
    const pyqs = await Pyq.find(filter).sort({ year: -1 });

    res.status(200).json({
      success: true,
      pyqs,
    });
  } catch (error) {
    console.error("Error in getPyqs:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/pyqs/:id (Admin only)
export const deletePyq = async (req, res) => {
  try {
    const pyq = await Pyq.findById(req.params.id);
    if (!pyq) {
      return res.status(404).json({ success: false, message: "PYQ not found" });
    }

    await cloudinary.uploader.destroy(pyq.publicId, { resource_type: "raw" });
    await pyq.deleteOne();

    res.status(200).json({
      success: true,
      message: "PYQ deleted successfully",
    });
  } catch (error) {
    console.error("Error in deletePyq:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};