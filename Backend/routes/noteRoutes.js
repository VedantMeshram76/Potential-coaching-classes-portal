import express from "express";
import { verifyToken } from "../middleware/verifyToken.js";
import { isAdmin } from "../middleware/adminAuth.js";
import upload from "../middleware/multer.js";
import { uploadNote, getNotes, deleteNote } from "../controllers/note_control.js";

const noteRouter = express.Router();

noteRouter.get("/", getNotes);
noteRouter.post("/upload", verifyToken, isAdmin, upload.single("pdf"), uploadNote);
noteRouter.delete("/:id", verifyToken, isAdmin, deleteNote);

export default noteRouter;