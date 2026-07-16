import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Letter from "./pages/Letter";
import TheBirthdayLetter from "./pages/TheBirthdayLetter";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import MusicToggle from "./components/MusicToggle";
import "./index.css";
import "./App.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Router>
      {/* Global ambient layer — rendered on all pages */}
      <div className="luxury-bg" aria-hidden="true" />
      <CursorGlow />
      <ScrollProgress />
      <MusicToggle />

      <Routes>
        <Route path="/"                    element={<Home />} />
        <Route path="/letter"              element={<Letter />} />
        <Route path="/the-birthday-letter" element={<TheBirthdayLetter />} />
      </Routes>
    </Router>
  </React.StrictMode>
);
