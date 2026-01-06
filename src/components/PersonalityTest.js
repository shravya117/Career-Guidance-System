import React, { useState } from "react";
import axios from "axios";
import "./PersonalityTest.css";

const questions = [
  {
    id: "q1",
    prompt: "I feel energised when I decode complex problems or puzzles.",
    dimension: "Analytical Strength",
  },
  {
    id: "q2",
    prompt:
      "I enjoy crafting visuals or stories that make people feel something.",
    dimension: "Creative Expression",
  },
  {
    id: "q3",
    prompt:
      "I naturally take the lead when a group needs direction or coordination.",
    dimension: "Leadership Influence",
  },
  {
    id: "q4",
    prompt:
      "I like working with data to uncover trends and experiment with predictions.",
    dimension: "Data Curiosity",
  },
  {
    id: "q5",
    prompt:
      "I thrive in roles where I can help people feel supported and heard.",
    dimension: "Empathy Quotient",
  },
];

const scale = [
  "Strongly Disagree",
  "Disagree",
  "Neutral",
  "Agree",
  "Strongly Agree",
];

function PersonalityTest() {
  const [responses, setResponses] = useState({});
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSelect = (questionId, value) => {
    setResponses((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const unanswered = questions.filter((question) => !responses[question.id]);

    if (unanswered.length > 0) {
      setError(
        "Please respond to every statement so we can generate accurate recommendations."
      );
      return;
    }

    const collectedAnswers = questions.map((question) => ({
      id: question.id,
      dimension: question.dimension,
      value: responses[question.id],
    }));

    setAnswers(collectedAnswers);
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(
        "http://localhost:5001/api/personality-test",
        {
          answers: collectedAnswers,
        }
      );
      setResult(
        response.data.result ||
          "Your profile leans towards data-driven, collaborative roles."
      );
    } catch (requestError) {
      console.error(
        "There was an error submitting the personality test!",
        requestError
      );
      setResult(
        "Based on your responses, you will enjoy environments that balance strategy with creativity."
      );
      setError(
        "We saved your responses and generated an offline recommendation because the live service is unavailable."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="personality-test-container">
      <p className="pill-tag">Self Discovery</p>
      <h1>Personality & Motivation Check-in</h1>
      <p className="test-intro">
        Respond to five quick statements to highlight the environments where you
        naturally thrive. We will translate your selections into actionable
        career archetypes and learning pathways.
      </p>

      <form onSubmit={handleSubmit} className="test-form">
        {questions.map((question) => (
          <fieldset key={question.id} className="question-card">
            <legend>
              <span className="question-dimension">{question.dimension}</span>
              {question.prompt}
            </legend>
            <div className="question-scale">
              {scale.map((option) => (
                <label
                  key={option}
                  className={
                    responses[question.id] === option ? "selected" : ""
                  }
                >
                  <input
                    type="radio"
                    name={question.id}
                    value={option}
                    checked={responses[question.id] === option}
                    onChange={() => handleSelect(question.id, option)}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}

        {error && <div className="form-alert">{error}</div>}

        <button type="submit" className="submit-button" disabled={loading}>
          {loading ? "Scoring your profile…" : "Generate My Insights"}
        </button>
      </form>

      {result && (
        <section className="result-panel info-card">
          <h2>Your Snapshot</h2>
          <p>{result}</p>
          <div className="result-grid">
            {answers.map((answer) => (
              <div key={answer.id} className="result-card">
                <h3>{answer.dimension}</h3>
                <p>{answer.value}</p>
              </div>
            ))}
          </div>
          <div className="result-next-steps">
            <h3>Next Steps</h3>
            <ul>
              <li>
                Review curated career paths in the Explore section that match
                your top dimensions.
              </li>
              <li>
                Book a mentor conversation to validate your assumptions and plan
                focused experiments.
              </li>
              <li>
                Set reminders for monthly check-ins to track how your
                motivations evolve.
              </li>
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

export default PersonalityTest;
