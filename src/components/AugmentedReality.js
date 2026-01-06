import React from "react";

function AugmentedReality() {
  return (
    <div className="ar-device">
      <div className="ar-device-screen">
        <div className="ar-hud">
          <span className="ar-hud-label">Live Scenario</span>
          <h3>Product Designer</h3>
          <p>
            Analyse the latest usability test, prioritise improvements, and
            pitch two design iterations that enhance the onboarding flow.
          </p>
          <div className="ar-hud-tags">
            <span className="pill-tag">Empathy</span>
            <span className="pill-tag">Wireframing</span>
            <span className="pill-tag">User Testing</span>
          </div>
        </div>
        <div className="ar-overlay">
          <div className="ar-overlay-card">
            <h4>Next Interaction</h4>
            <p>
              Collaborate with the virtual researcher to review emerging pain
              points.
            </p>
            <button type="button" className="ar-overlay-action">
              Join Session
            </button>
          </div>
          <div className="ar-overlay-insight">
            <h5>Instant Insight</h5>
            <p>
              Your curiosity score increased by 8% compared to last session.
            </p>
          </div>
        </div>
      </div>
      <div className="ar-device-base" />
    </div>
  );
}

export default AugmentedReality;
