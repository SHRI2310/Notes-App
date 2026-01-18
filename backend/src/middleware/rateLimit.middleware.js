import ApiError from "../utils/ApiError.js";

// Stores timestamps of user requests in memory
const userRequests = new Map();

export default function rateLimit(req, res, next) {
  try {
    const userId = req.user.userId; // set by auth middleware
    if (!userId) throw new ApiError(401, "Unauthorized");

    const now = Date.now();

    if (!userRequests.has(userId)) {
      userRequests.set(userId, []);
    }

    // Keep only requests from last 1 minute
    let timestamps = userRequests.get(userId).filter((t) => now - t < 60000);

    if (timestamps.length >= 5) {
      return res.status(429).json({
        error: "Rate limit exceeded. Try again later.",
      });
    }

    // Add current request
    timestamps.push(now);
    userRequests.set(userId, timestamps);

    next();
  } catch (err) {
    next(err);
  }
}
