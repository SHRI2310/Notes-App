import express from "express";
import auth from "../middleware/auth.middleware.js";
import rateLimit from "../middleware/rateLimit.middleware.js";
import {
  createNote,
  getNotes,
  getNote,
  deleteNote,
} from "../controllers/note.controller.js";

const router = express.Router();

// Create note with auth + per-user rate limiting
router.post("/", auth, rateLimit, createNote);

// Get all notes for logged-in user
router.get("/", auth, getNotes);

// Get single note by ID (user-specific)
router.get("/:id", auth, getNote);

// Delete note (user-specific)
router.delete("/:id", auth, deleteNote);

export default router;
