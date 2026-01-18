import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Notes from "./components/Notes";
import { useState, useEffect } from "react";


function App() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            token
              ? <Navigate to="/notes" />
              : <Login setToken={setToken} />
          }
        />

        <Route
          path="/notes"
          element={
            token
              ? <Notes setToken={setToken} />
              : <Navigate to="/" />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

