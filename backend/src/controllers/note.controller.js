import Note from "../models/note.model.js";
import ApiError from "../utils/ApiError.js";

// ===== CREATE NOTE =====
export const createNote = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    if(!title || !content)   throw new ApiError(400, "Title and content are required");
    const note = await Note.create({
      title,
      content,
      owner: req.user.userId, // set from auth middleware
    });

  return res.status(201).json(note);
  } catch (err) {
    next(err);
  }
};

// ===== GET ALL NOTES (user-specific) =====
export const getNotes = async (req, res, next) => {
  try {
    //will return all notes of loggedin user
  const notes = await Note.find({ owner: req.user.userId });
   return  res.json(notes);
  } catch (err) {
    next(err);
  }
};

// ===== GET SINGLE NOTE =====
export const getNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) throw new ApiError(404, "Note not found");
    if (note.owner.toString() !== req.user.userId)
      throw new ApiError(403, "Forbidden");

    return   res.json(note);
  } catch (err) {
    next(err);
  }
};

// ===== DELETE NOTE =====
export const deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) throw new ApiError(404, "Note not found");
    if (note.owner.toString() !== req.user.userId)
      throw new ApiError(403, "Forbidden");

    await note.deleteOne();
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    next(err);
  }
};
