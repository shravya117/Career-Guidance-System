import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import AugmentedReality from "../components/AugmentedReality";
import "./ARExperience.css";

const featureCards = [
  {
    title: "Interactive Role Previews",
    description:
      "Step inside day-in-the-life simulations for technology, design, healthcare, and finance roles without leaving your room.",
  },
  {
    title: "Skill Match Overlays",
    description:
      "Overlay your strengths with each virtual workspace to instantly see how your abilities align with role expectations.",
  },
  {
    title: "Guided Mentorship Moments",
    description:
      "Hear advice from industry mentors who appear beside you as holographic guides during each scenario.",
  },
];

const setupSteps = [
  "Launch the mobile companion app and scan the QR code displayed on your desktop dashboard.",
  "Choose the career track you are curious about: Engineering, Creative Arts, Healthcare, or Business.",
  "Follow the immersive prompts and interact with task cards, artifacts, and mentor tips to complete each mission.",
  "Save highlights to your portfolio and receive personalized recommendations at the end of every session.",
];

function ARExperience() {
  return (
    <div className="ar-page">
      <section className="ar-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="ar-hero-text">
              <p className="pill-tag">Immersive Guidance</p>
              <h1>Experience Careers in Augmented Reality</h1>
              <p>
                Immerse yourself in realistic workplaces, test your
                decision-making skills, and discover career paths that resonate
                with your strengths using blended AR experiences designed for
                curious learners.
              </p>
              <div className="ar-hero-actions">
                <Button variant="light" size="lg" href="/explore-career">
                  Browse Career Tracks
                </Button>
                <Button
                  variant="outline-light"
                  size="lg"
                  href="/personality-test"
                >
                  Personalize My Journey
                </Button>
              </div>
            </Col>
            <Col lg={6} className="ar-hero-visual">
              <AugmentedReality />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="ar-features">
        <Container>
          <h2 className="section-title">What You Can Explore</h2>
          <p className="section-subtitle">
            Each AR module blends narrative storytelling, real-world tasks, and
            mentor insights so you can try careers before you commit.
          </p>
          <Row xs={1} md={3} className="g-4">
            {featureCards.map((card) => (
              <Col key={card.title}>
                <Card className="info-card">
                  <Card.Body>
                    <Card.Title>{card.title}</Card.Title>
                    <Card.Text>{card.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="ar-how">
        <Container>
          <h2 className="section-title">How It Works</h2>
          <ol className="ar-steps">
            {setupSteps.map((step, index) => (
              <li key={step}>
                <span className="ar-step-index">0{index + 1}</span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="ar-get-started">
        <Container>
          <Row className="align-items-center">
            <Col md={7}>
              <h2>Ready to Craft Your First AR Mission?</h2>
              <p>
                Our onboarding team will help you calibrate your device, choose
                a focus area, and build a development plan that brings your
                dream role into view.
              </p>
            </Col>
            <Col md={5} className="text-md-end">
              <Button
                variant="primary"
                size="lg"
                href="mailto:support@careercompass.com"
              >
                Book an Orientation Call
              </Button>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default ARExperience;
