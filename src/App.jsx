import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./user/Dashboard"
import AuthMiddleware from "./Sequrity/authMiddelware"
function App() {
  return (
    <>
      <nav>
        <Link to="/login">
          <button>Login</button>
        </Link>

        <Link to="/register">
          <button>Register</button>
        </Link>
      </nav>

      <hr />
<Link to="/u/dashboard">Dashboard</Link>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Default Route */}
        <Route path="*" element={<Login />} />
        <Route path="/u/dashboard" element={<AuthMiddleware><Dashboard/></AuthMiddleware>} />
      </Routes>
    </>
  );
}

export default App;