# Given Task
 Tech Stack (Mandatory)
Backend: Node.js + Express.js

Database: MongoDB (local or Atlas)

Authentication: JWT

Frontend: React (optional, minimal)

Language: JavaScript (TypeScript optional)

Focus more on backend correctness than UI.

🧩 Functional Requirements
1️⃣ Authentication Module
Register User
POST /api/auth/register
Fields: name, email, password

Email must be unique

Password must be hashed using bcrypt

Login User
POST /api/auth/login
Validate credentials

Return JWT token on success

2️⃣ Notes Module
Note Schema
{
  title: String,
  content: String,
  owner: ObjectId (User),
  createdAt: Date
}
APIs to Implement (Protected Routes)
Create Note
POST /api/notes
Get All Notes (User-specific)
GET /api/notes
Return only the logged-in user’s notes

Get Single Note
GET /api/notes/:id
User should not access another user’s note

Delete Note
DELETE /api/notes/:id
⚠️ Special Requirement – Rate Limiting (Important)
A user can create maximum 5 notes per minute.

If the limit is exceeded, return:

{
  "error": "Rate limit exceeded. Try again later."
}
Constraints
Do NOT use any external rate-limiting libraries

Rate limit must be per user, not global

You may use in-memory or database-based logic

🔐 Authorization & Error Handling
You must handle:

Missing JWT token

Invalid or expired token

User accessing another user’s resource

Expected Status Codes
401 – Unauthorized (not logged in)

403 – Forbidden (accessing others’ data)

404 – Resource not found

Use centralized error handling with consistent response formats.

🎨 Frontend (Optional – Bonus)
Basic React UI for:

Login
Create note
List notes
No design or styling evaluation


# Setup instructions
1. Clone the repo 
2. Create `.env` for reference .env.example file is also there in the `backend` folder and add the following environment variables:
   PORT=8081
   MONGO_URI=mongodb://localhost:27017/notes-app
   JWT_ACCESS_SECRET=your_access_secret
   JWT_REFRESH_SECRET=your_refresh_secret

3. Start MongoDB locally or use MongoDB Atlas.
4. command to start the backend server:
   cd backend
   npm install
   npm start
5. (Optional) To start the frontend server:
   cd frontend  
    npm install
    npm run dev
6. Test the APIs using Postman or any API testing tool. Also added Postman collection in the Backend Folder.
   
# API Endpoints
## Authentication
1. POST	/api/auth/register	Register a new user
2. POST	/api/auth/login	Login user and return access token
3. POST	/api/auth/logout	Logout user and clear refresh token
4. POST	/api/auth/refresh	Generate new access token using refresh token
## Notes
1. POST	/api/notes	Create a new note (Rate limited to 5 per minute)        
2. GET	/api/notes	Get all notes for the logged-in user
3. GET	/api/notes/:id	Get a single note by ID (only if owned by user)
4. DELETE	/api/notes/:id	Delete a note by ID (only if owned by user)

# Explanation of rate-limiting logic
Each user can create a maximum of 5 notes per minute.
Implemented using an in-memory Map that stores timestamps of each user’s requests.
On every request:
Filter out timestamps older than 1 minute.
If user has already made 5 requests in the last minute → return 429 Rate limit exceeded.
Otherwise, add current timestamp and allow the request.

# Assumptions
1. Each user can only access their own notes.
2. Access token is stored in localStorage; refresh token is stored as HTTP-only cookie.
3. MongoDB is available and running when the backend starts.
4. Rate limiting is per user, not global.
5. Users will provide valid input (e.g., note title) – minimal frontend validation.

# Limitations
1. No note update/edit functionality – only create, read, and delete.
2. No pagination or filtering for notes.
3. No email verification or password reset flows.
4. Rate limiting is in-memory, so it will reset if the server restarts.