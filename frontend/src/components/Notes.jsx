import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Notes({ setToken }) {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  // Fetch notes
  const fetchNotes = async () => {
    const res = await fetch("http://localhost:8081/api/notes", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      credentials: "include",
    });

    if (res.status === 401) {
      logout();
      return;
    }

    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Create note
  const createNote = async () => {
    if (!title.trim()) return;

    const res = await fetch("http://localhost:8081/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      credentials: "include",
      body: JSON.stringify({ title, content }),
    });

    if (res.ok) {
      setTitle("");
      setContent("");
      fetchNotes(); // refresh list
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    await fetch(`http://localhost:8081/api/notes/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      credentials: "include",
    });

    setNotes(notes.filter(n => n._id !== id));
  };

  // Logout
  const logout = async () => {
    await fetch("http://localhost:8081/api/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    localStorage.removeItem("token");
    setToken(null);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3>Your Notes</h3>
        <button className="btn btn-danger" onClick={logout}>
          Logout
        </button>
      </div>

      {/* Add Note */}
      <div className="card p-3 mb-4">
        <input
          className="form-control mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="form-control mb-2"
          placeholder="Content (optional)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button className="btn btn-primary" onClick={createNote}>
          Add Note
        </button>
      </div>

      {/* Notes List */}
      {notes.length === 0 && <p>No notes found</p>}

      {notes.map(note => (
        <div
          key={note._id}
          className="card p-3 mb-2 d-flex flex-row justify-content-between align-items-center"
        >
          <div>
            <strong>{note.title}</strong>
            {note.content && <p className="mb-0">{note.content}</p>}
          </div>

          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => deleteNote(note._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}
