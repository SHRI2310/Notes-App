import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import noteRoutes from "./routes/note.routes.js";
import errorHandler from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())


app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use(errorHandler);

export default app;
