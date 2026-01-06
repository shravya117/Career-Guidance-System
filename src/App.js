import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ExploreCareer from "./pages/ExploreCareer";
import PersonalityTest from "./components/PersonalityTest";
import ARExperience from "./pages/ARExperience";
import CustomNavbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-root">
        <CustomNavbar />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore-career" element={<ExploreCareer />} />
            <Route path="/personality-test" element={<PersonalityTest />} />
            <Route path="/ar-experience" element={<ARExperience />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
