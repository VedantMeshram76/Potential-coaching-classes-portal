import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { isAdmin } from "../middleware/adminAuth.js";
import upload from "../middleware/multer.js";
import { uploadPyq, getPyqs, deletePyq } from "../controllers/pyq_control.js";

const pyqRouter = express.Router();

pyqRouter.get("/", getPyqs);
pyqRouter.post("/upload", verifyToken, isAdmin, upload.single("pdf"), uploadPyq);
pyqRouter.delete("/:id", verifyToken, isAdmin, deletePyq);

export default pyqRouter;