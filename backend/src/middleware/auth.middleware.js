import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";

export default function auth(req, res, next) {
  try {
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.split(" ")[1];
        if (!token)  throw new ApiError(401, "Unauthorized");

        const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.user = payload;
        next();
  } catch {
    throw new ApiError(401, "Invalid or expired token");
  }
}
