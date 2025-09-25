import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import FOOTER from "./components/footer";

// Pages
import About from "./pages/about";
import Resume from "./pages/resume";
import Projects from "./pages/projects";
import Contact from "./pages/contact";

const App = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-grow px-4 bg-stone-100">
          <Routes>
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <FOOTER />
      </div>
    </Router>
  );
};

export default App;
