import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import PlayerDashboard from "./components/Dashboard/PlayerDashboard";
import AdminDashboard from "./components/Admin/AdminDashboard";
import Header from "./components/Header/Header";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  if (!user) {
    return (
      <Router>
        <Header />
        <Routes>
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Header />
      <Routes>
        {user.role === "admin" ? (
          <Route path="/*" element={<AdminDashboard />} />
        ) : (
          <Route path="/*" element={<PlayerDashboard />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;
