import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    const res = await fetch("http://localhost:8081/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.accessToken) {
      localStorage.setItem("token", data.accessToken);
      setToken(data.accessToken); // 🔥 THIS is missing
      navigate("/notes");
    }
  };

  return (
    <div className="card p-3 w-50 mx-auto mt-5">
      <div className="d-flex flex-column gap-3 mb-3">
        <input
          className="form-control"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="form-control"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button className="btn btn-primary w-100" onClick={login}>
        Login
      </button>
    </div>
  );
}
