import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Step1 from "./pages/Step1";
import Step2 from "./pages/Step2";
import Step3 from "./pages/Step3";
import Step4 from "./pages/Step4";
import Step5 from "./pages/Step5";
import "./index.css";

function App() {
  return (
    <Router>
      <div>
        {/* Navbar */}
        <nav className="navbar">
          <h1 className="logo">ITMC311 PT03</h1>
          <ul className="nav-links">
            <li><Link to="/">Step 1</Link></li>
            <li><Link to="/step2">Step 2</Link></li>
            <li><Link to="/step3">Step 3</Link></li>
            <li><Link to="/step4">Step 4</Link></li>
            <li><Link to="/step5">Step 5</Link></li>
          </ul>
        </nav>

        {/* Page Container */}
        <div className="container">
          <Routes>
            <Route path="/" element={<Step1 />} />
            <Route path="/step2" element={<Step2 />} />
            <Route path="/step3" element={<Step3 />} />
            <Route path="/step4" element={<Step4 />} />
            <Route path="/step5" element={<Step5 />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
