import React from "react";
import { Navbar, Nav } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function NavbarComponent() {
  return (
    <Navbar expand="lg" className="custom-navbar" sticky="top">
      <Navbar.Brand as={NavLink} to="/" className="navbar-brand-custom">
        Career Compass
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="primary-nav" />
      <Navbar.Collapse id="primary-nav">
        <Nav className="ms-auto">
          <Nav.Link as={NavLink} to="/" className="navbar-link">
            Home
          </Nav.Link>
          <Nav.Link as={NavLink} to="/explore-career" className="navbar-link">
            Explore Careers
          </Nav.Link>
          <Nav.Link as={NavLink} to="/personality-test" className="navbar-link">
            Personality Test
          </Nav.Link>
          <Nav.Link as={NavLink} to="/ar-experience" className="navbar-link">
            AR Experience
          </Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}

export default NavbarComponent;
