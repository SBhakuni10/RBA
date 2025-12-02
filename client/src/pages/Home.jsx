import React, { useEffect, useState } from "react";
import { Box, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

import Profile from "../components/Profile";
import Education from "../components/Education";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import ExtraDetails from "../components/ExtraDetails";

import "../styles/Home.css";

const Home = () => {
  const [activeComponent, setActiveComponent] = useState("profile");
  const [showWelcome, setShowWelcome] = useState(false);
  const navigate = useNavigate();

  // Show welcome message only once
  useEffect(() => {
    const hasVisited = localStorage.getItem("hasSeenWelcome");
    if (!hasVisited) {
      setShowWelcome(true);
      localStorage.setItem("hasSeenWelcome", true);
    }
  }, []);

  // Hide welcome message after 3 seconds
  useEffect(() => {
    if (showWelcome) {
      const timeout = setTimeout(() => setShowWelcome(false), 3000);
      return () => clearTimeout(timeout);
    }
  }, [showWelcome]);

  const handleNext = () => {
    switch (activeComponent) {
      case "profile":
        setActiveComponent("educationalDetails");
        break;
      case "educationalDetails":
        setActiveComponent("projectsDetails");
        break;
      case "projectsDetails":
        setActiveComponent("experienceDetails");
        break;
      case "experienceDetails":
        setActiveComponent("extraDetails");
        break;
      default:
        break;
    }
  };

  const handleBack = () => {
    switch (activeComponent) {
      case "educationalDetails":
        setActiveComponent("profile");
        break;
      case "projectsDetails":
        setActiveComponent("educationalDetails");
        break;
      case "experienceDetails":
        setActiveComponent("projectsDetails");
        break;
      case "extraDetails":
        setActiveComponent("experienceDetails");
        break;
      default:
        break;
    }
  };

  const getPageNumber = () => {
    const pageMap = {
      profile: 1,
      educationalDetails: 2,
      projectsDetails: 3,
      experienceDetails: 4,
      extraDetails: 5,
    };
    return pageMap[activeComponent] || 1;
  };

  const handleResume = () => {
    navigate("/resume/template=1");
  };

  const containerStyle = {
    marginTop: 30,
    display: "flex",
    justifyContent: "center",
  };

  const paperStyle = {
    margin: "10px",
    width: "80%",
    padding: "20px",
    backgroundColor: "#fff",
  };

  return (
    <Box style={containerStyle}>
      <Paper elevation={3} style={paperStyle}>
        {showWelcome && (
          <div className="welcome-container">
            <h1 className="welcome-text">Welcome!</h1>
          </div>
        )}

        {/* Render the active component */}
        {activeComponent === "profile" && <Profile onNext={handleNext} />}
        {activeComponent === "educationalDetails" && (
          <Education onBack={handleBack} onNext={handleNext} />
        )}
        {activeComponent === "projectsDetails" && (
          <Projects onBack={handleBack} onNext={handleNext} />
        )}
        {activeComponent === "experienceDetails" && (
          <Experience onBack={handleBack} onNext={handleNext} />
        )}
        {activeComponent === "extraDetails" && (
          <ExtraDetails onBack={handleBack} />
        )}

        {/* Navigation Buttons */}
        <div style={{ textAlign: "center", marginTop: 16 }}>
          {activeComponent !== "profile" && (
            <Button
              variant="contained"
              onClick={handleBack}
              sx={{ marginRight: 1, borderRadius: "20px", width: "5rem" }}
            >
              Back
            </Button>
          )}
          {activeComponent !== "extraDetails" && (
            <Button
              variant="contained"
              onClick={handleNext}
              sx={{ borderRadius: "20px", width: "5rem" }}
            >
              Next
            </Button>
          )}

          {activeComponent === "extraDetails" && (
            <div style={{ marginTop: 16 }}>
              <Button variant="contained" onClick={handleResume}>
                Review Your Resume
              </Button>
            </div>
          )}

          <div style={{ marginTop: "10px" }}>
            <p>Page {getPageNumber()}</p>
          </div>
        </div>
      </Paper>
    </Box>
  );
};

export default Home;
