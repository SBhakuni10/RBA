import { Box, Button, Paper, Typography, CircularProgress } from "@mui/material";
import React, { useRef, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Confetti from "react-confetti";
import DownloadIcon from "@mui/icons-material/Download";
import github from "../../assets/github.png";
import leetcode from "../../assets/leetcode.png";
import codechef from "../../assets/codechef.png";
import codeforces from "../../assets/codeforces.png";
import html2pdf from "html2pdf.js";
import Feedback from "../Feedback";
import moment from "moment";
import "../../styles/resumetemplate1.css";

export default function Template1() {
  const ref = useRef();
  const profile = useSelector((state) => state.profileDetails);
  const education = useSelector((state) => state.educationDetails);
  const projects = useSelector((state) => state.projectDetails);
  const experience = useSelector((state) => state.experienceDetails);
  const extraDetails = useSelector((state) => state.extraDetails);

  const [congratsVisible, setCongratsVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [feedbackShown, setFeedbackShown] = useState(false);

  useEffect(() => {
    const feedbackAlreadyShown = localStorage.getItem("feedbackShown");
    if (feedbackAlreadyShown) setFeedbackShown(true);
  }, []);

  const externalLinks = [
    { name: "github", icon: github, url: profile.github },
    { name: "leetcode", icon: leetcode, url: profile.leetcode },
    { name: "codechef", icon: codechef, url: profile.codechef },
    { name: "codeforces", icon: codeforces, url: profile.codeforces },
  ];

  const handleDownload = () => {
    const resumeContainer = document.querySelector(".resume-container");
    if (!resumeContainer) return console.error("Resume container not found.");

    setLoading(true);

    const opt = {
      margin: [0.1, 0.1, 0.1, 0.1], // top, left, bottom, right
      filename: "user-resume.pdf",
      image: { type: "jpeg", quality: 1.0 },
      html2canvas: { scale: 2 }, // scale down for single-page fit
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    html2pdf().set(opt).from(resumeContainer).save().then(() => {
      setLoading(false);
      setCongratsVisible(true);
      setTimeout(() => setCongratsVisible(false), 5000);
    });
  };

  const customStyle = {
    width: "100%",
    maxWidth: "794px",
    height: "auto",
    padding: "1rem 1rem",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
    backgroundColor: "#ffffff",
    display: "flex",
    flexDirection: "column",
    fontSize: "12px", // smaller font to fit content
    lineHeight: 1.2,
  };

  return (
    <>
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        numberOfPieces={congratsVisible ? 600 : 0}
      />

      <Box sx={{ display: "flex", justifyContent: "center", flexDirection: "column", margin: "2vw" }}>
        <Paper className="resume-container" elevation={2} style={customStyle} ref={ref}>
          {/* Heading */}
          <h1 className="name-heading">{profile.firstName} {profile.lastName}</h1>

          {/* Contact Info */}
          <div className="user-detail" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap" }}>
            {profile.mobile && <div className="data"><i className="fa-solid fa-phone" /> {profile.mobile}</div>}
            {profile.email && <div className="data"><i className="fa-solid fa-envelope" /> {profile.email}</div>}
            {profile.address && <div className="data"><i className="fa-solid fa-map-marker" /> {profile.address}</div>}
          </div>

          <div className="resume-content" style={{ display: "flex", justifyContent: "space-between" }}>
            {/* Left Section */}
            <div className="left-section" style={{ width: "48%" }}>
              {/* Education */}
              <div className="education-info">
                <div className="heading">Education</div>
                <hr />
                {education?.college && (
                  <div className="info">
                    <p className="college">{education.college} ({education.year} {education.branch})</p>
                    {education.grades && <p>CGPA: {education.grades}</p>}
                  </div>
                )}
                {education?.higherCollege && (
                  <div className="info">
                    <p className="college">{education.higherCollege}</p>
                    {education.percentage && <p>Percentage: {education.percentage}%</p>}
                  </div>
                )}
                {education?.school && (
                  <div className="info">
                    <p className="college">{education.school}</p>
                    {education.percentage2 && <p>Percentage: {education.percentage2}%</p>}
                  </div>
                )}
              </div>

              {/* Skills */}
              {extraDetails?.skills && Object.keys(extraDetails.skills).length > 0 && (
                <div className="skills">
                  <div className="heading">Skills</div>
                  <hr />
                  {Object.keys(extraDetails.skills).map((key) => extraDetails.skills[key]?.length > 0 && (
                    <div key={key}>
                      <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {extraDetails.skills[key].join(", ")}
                    </div>
                  ))}
                </div>
              )}

              {/* Coding Links */}
              <div className="links">
                <div className="heading">Coding Profile</div>
                <hr />
                {externalLinks.map((link) => link.url && (
                  <div key={link.name} style={{ display: "flex", alignItems: "center", marginBottom: "0.2rem" }}>
                    <img src={link.icon} alt={link.name} style={{ width: "20px", marginRight: "0.5rem" }} />
                    <a href={link.url} target="_blank" rel="noopener noreferrer">{link.name}</a>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Section */}
            <div className="right-section" style={{ width: "48%" }}>
              {/* Experience */}
              {experience?.length > 0 && (
                <div className="experience">
                  <div className="heading">Experience</div>
                  <hr />
                  {experience.map((exp, idx) => (
                    <div key={idx} style={{ marginBottom: "0.3rem" }}>
                      <strong>{exp.role}</strong> at {exp.institute} ({moment(exp.start_date).format("MMM-YYYY")} - {moment(exp.end_date).format("MMM-YYYY")})
                      <p style={{ margin: 0 }}>{exp.desc}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Projects */}
              {projects?.length > 0 && (
                <div className="projects">
                  <div className="heading">Projects</div>
                  <hr />
                  {projects.map((proj, idx) => (
                    <div key={idx} style={{ marginBottom: "0.3rem" }}>
                      <strong>{proj.title}</strong> ({proj.techStack})
                      <p style={{ margin: 0 }}>{proj.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Achievements */}
              {extraDetails?.achievements?.length > 0 && (
                <div className="achievements">
                  <div className="heading">Achievements</div>
                  <hr />
                  <ul>
                    {extraDetails.achievements.map((ach, idx) => <li key={idx}>{ach}</li>)}
                  </ul>
                </div>
              )}

              {/* Extra Curricular */}
              {extraDetails?.extraCoCurricular?.length > 0 && (
                <div className="extra-curricular">
                  <div className="heading">Extra Curricular</div>
                  <hr />
                  <ul>
                    {extraDetails.extraCoCurricular.map((ex, idx) => <li key={idx}>{ex}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Paper>

        {/* Download Button */}
        <Button
          variant="contained"
          sx={{
            margin: "20px auto",
            display: "block",
            borderRadius: "20px",
            width: "12rem",
            backgroundColor: "var(--btn)",
            color: "black",
            "&:hover": { backgroundColor: "var(--btnHover)" },
          }}
          onClick={handleDownload}
          endIcon={<DownloadIcon />}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Download"}
        </Button>

        <Feedback open={open} handleClose={() => setOpen(false)} />
      </Box>
    </>
  );
}
