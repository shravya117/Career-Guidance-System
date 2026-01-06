import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ExploreCareer.css";

const fallbackPaths = [
  {
    id: "software-developer",
    name: "Software Developer",
    description:
      "Design, build, and ship digital products that solve complex user problems.",
    cluster: "Technology",
    salary: "₹8L – ₹18L",
    growth: "High Growth · 22% YoY",
    skills: ["JavaScript", "Problem Solving", "Agile Teams"],
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    description:
      "Transform raw information into strategic insights through modelling and experimentation.",
    cluster: "Analytics",
    salary: "₹10L – ₹24L",
    growth: "Emerging · 27% YoY",
    skills: ["Python", "Machine Learning", "Communication"],
  },
  {
    id: "ux-designer",
    name: "UX Designer",
    description:
      "Craft intuitive experiences that make technology accessible and delightful.",
    cluster: "Design",
    salary: "₹6L – ₹15L",
    growth: "Stable · 15% YoY",
    skills: ["User Research", "Prototyping", "Storytelling"],
  },
  {
    id: "clinical-pharmacist",
    name: "Clinical Pharmacist",
    description:
      "Support patient recovery plans with precise medication expertise and counselling.",
    cluster: "Healthcare",
    salary: "₹5L – ₹12L",
    growth: "Growing · 18% YoY",
    skills: ["Attention to Detail", "Patient Care", "Pharmacology"],
  },
];

const categories = [
  "All Domains",
  "Technology",
  "Analytics",
  "Design",
  "Healthcare",
];

function ExploreCareer() {
  const [careerPaths, setCareerPaths] = useState(fallbackPaths);
  const [selectedCategory, setSelectedCategory] = useState("All Domains");
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/career-paths")
      .then((response) => {
        const enriched = response.data.map((path) => {
          const fallback = fallbackPaths.find(
            (item) => item.name === path.name
          );
          return fallback ? { ...fallback, ...path } : path;
        });
        setCareerPaths(enriched.length > 0 ? enriched : fallbackPaths);
      })
      .catch((fetchError) => {
        console.error("Error fetching data:", fetchError);
        setError(
          "Live data is unavailable right now. Showing curated recommendations instead."
        );
        setCareerPaths(fallbackPaths);
      });
  }, []);

  const filteredPaths = careerPaths.filter((path) =>
    selectedCategory === "All Domains"
      ? true
      : path.cluster === selectedCategory
  );

  return (
    <div className="explore-page">
      <section className="explore-hero">
        <div className="explore-hero-text">
          <p className="pill-tag">Career Discovery</p>
          <h1 className="section-title">
            Tailored Career Paths for Curious Minds
          </h1>
          <p className="section-subtitle">
            Search across high-growth domains, compare outcomes, and chart an
            actionable plan that aligns with your motivations and lifestyle
            priorities.
          </p>
        </div>
        <div className="explore-hero-stats">
          <div>
            <span className="stat-value">95%</span>
            <span className="stat-label">
              feel clearer about their next step
            </span>
          </div>
          <div>
            <span className="stat-value">120+</span>
            <span className="stat-label">
              career blueprints curated monthly
            </span>
          </div>
          <div>
            <span className="stat-value">48 hrs</span>
            <span className="stat-label">
              average time to receive mentor feedback
            </span>
          </div>
        </div>
      </section>

      {error && <div className="explore-alert">{error}</div>}

      <section className="explore-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-chip ${
              selectedCategory === category ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </section>

      <section className="explore-grid">
        {filteredPaths.map((path) => (
          <article key={path.id} className="info-card explore-card">
            <header>
              <h3>{path.name}</h3>
              <span className="cluster-tag">
                {path.cluster || "Generalist"}
              </span>
            </header>
            <p>{path.description}</p>
            <div className="explore-meta">
              <span>{path.salary || "Compensation varies by region"}</span>
              <span>{path.growth || "Growth data coming soon"}</span>
            </div>
            {path.skills && (
              <div className="explore-skills">
                {path.skills.map((skill) => (
                  <span key={skill} className="pill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            )}
            <footer className="explore-footer">
              <a href="/personality-test" className="outline-link">
                Match My Personality
              </a>
              <a
                href="mailto:mentor@careercompass.com"
                className="primary-link"
              >
                Schedule Mentor Call
              </a>
            </footer>
          </article>
        ))}
        {filteredPaths.length === 0 && (
          <div className="explore-empty info-card">
            <h3>No paths for this domain yet</h3>
            <p>
              Tell us what you are searching for and we will add a personalised
              roadmap within 48 hours.
            </p>
            <a href="mailto:hello@careercompass.com" className="primary-link">
              Request a Custom Path
            </a>
          </div>
        )}
      </section>
    </div>
  );
}

export default ExploreCareer;
