import { Box, Button, CircularProgress, Paper } from "@mui/material";
import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import html2pdf from "html2pdf.js";
import Confetti from "react-confetti";
import github from "../../assets/github.png";
import leetcode from "../../assets/leetcode.png";
import codechef from "../../assets/codechef.png";
import codeforces from "../../assets/codeforces.png";
import DownloadIcon from "@mui/icons-material/Download";
import moment from "moment";
import "../../styles/resumetemplate2.css";

export default function Template2() {
  const profile = useSelector((state) => state.profileDetails);
  const education = useSelector((state) => state.educationDetails);
  const projects = useSelector((state) => state.projectDetails);
  const experience = useSelector((state) => state.experienceDetails);
  const extraDetails = useSelector((state) => state.extraDetails);

  const [loading, setLoading] = useState(false);
  const [congratsVisible, setCongratsVisible] = useState(false);
  const resumeRef = useRef();

  const codingLinks = [
    { icon: github, url: profile.github },
    { icon: leetcode, url: profile.leetcode },
    { icon: codechef, url: profile.codechef },
    { icon: codeforces, url: profile.codeforces },
  ];

  const handleDownload = () => {
    const resumeContainer = resumeRef.current;
    if (!resumeContainer) return console.error("Resume container not found.");

    setLoading(true);
    const opt = {
      margin: [0.1, 0.1, 0.1, 0.1],
      filename: "user-resume.pdf",
      image: { type: "jpeg", quality: 1.0 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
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
    margin: "auto",
    padding: "1rem",
    boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
    backgroundColor: "#fff",
    display: "flex",
    flexDirection: "column",
    fontSize: "12px",
    lineHeight: 1.2,
    height: "auto", // auto height to fit content
  };

  return (
    <>
      <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={congratsVisible ? 600 : 0} />
      <Box sx={{ display: "flex", justifyContent: "center", flexDirection: "column", margin: "2vw" }}>
        <Paper className="resume-container" elevation={2} style={customStyle} ref={resumeRef}>
          <h1 className="user-name">{profile.firstName} {profile.lastName}</h1>

          {/* Contact & Coding Links */}
          <div className="user-details" style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", fontSize: "0.9rem" }}>
            {profile.mobile && <p>📞 {profile.mobile}</p>}
            {profile.email && <p>✉️ {profile.email}</p>}
            {codingLinks.map((link, idx) =>
              link.url ? (
                <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.2rem" }}>
                  <img src={link.icon} alt="link" width={18} height={18} />
                  {profile.firstName?.toLowerCase()}_{profile.lastName?.toLowerCase()}
                </a>
              ) : null
            )}
          </div>

          {/* Experience */}
          {experience?.length > 0 && (
            <div className="expr">
              <h2>Experience</h2>
              <hr />
              {experience.map((exp, idx) => (
                <div key={idx} style={{ marginBottom: "0.2rem" }}>
                  <strong>{exp.role}</strong> @ {exp.institute} ({moment(exp.start_date).format("MMM-YYYY")} - {moment(exp.end_date).format("MMM-YYYY")})
                  <ul style={{ margin: "0.2rem 0", paddingLeft: "1rem" }}>
                    {exp.desc?.split("\n").map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects?.length > 0 && (
            <div className="project-details">
              <h2>Projects</h2>
              <hr />
              {projects.map((proj, idx) => (
                <div key={idx} style={{ marginBottom: "0.2rem" }}>
                  <strong>{proj.title}</strong> {proj.link && <a href={proj.link} target="_blank">🔗</a>}
                  <p style={{ margin: "0.1rem 0" }}>{proj.techStack}</p>
                  <ul style={{ margin: "0.1rem 0", paddingLeft: "1rem" }}>
                    {proj.description?.split("\n").map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          <div className="edu-section">
            <h2>Education</h2>
            <hr />
            {education?.college && (
              <div>
                <p>{education.college} ({education.branch} in {education.field})</p>
                {education.startYear && education.endYear && <p>{education.startYear} - {education.endYear}</p>}
                {education.grades && <p>CGPA: {education.grades}</p>}
              </div>
            )}
            {education?.higherCollege && (
              <div>
                <p>{education.higherCollege}</p>
                {education.board1 && <p>{education.board1}</p>}
                {education.startYear2 && education.endYear2 && <p>{education.startYear2} - {education.endYear2}</p>}
                {education.percentage && <p>Percentage: {education.percentage}%</p>}
              </div>
            )}
            {education?.school && (
              <div>
                <p>{education.school}</p>
                {education.board2 && <p>{education.board2}</p>}
                {education.startYear3 && education.endYear3 && <p>{education.startYear3} - {education.endYear3}</p>}
                {education.percentage2 && <p>Percentage: {education.percentage2}%</p>}
              </div>
            )}
          </div>

          {/* Skills */}
          {extraDetails?.skills && (
            <div className="skill-section">
              <h2>Skills</h2>
              <hr />
              {Object.keys(extraDetails.skills).map((key) =>
                extraDetails.skills[key]?.length > 0 && (
                  <p key={key}><strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {extraDetails.skills[key].join(", ")}</p>
                )
              )}
            </div>
          )}

          {/* Achievements & Extra Curricular */}
          {(extraDetails?.achievements?.length > 0 || extraDetails?.extraCoCurricular?.length > 0) && (
            <div className="achievement-extracurricular">
              <h2>Achievements & Extra Curricular</h2>
              <hr />
              <ul style={{ paddingLeft: "1rem", margin: "0.2rem 0" }}>
                {extraDetails.achievements.map((a, i) => <li key={i}>{a}</li>)}
                {extraDetails.extraCoCurricular.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          )}
        </Paper>

        {/* Download Button */}
        <Button
          variant="contained"
          sx={{ margin: "20px auto", borderRadius: "20px", width: "12rem", display: "block", backgroundColor: "var(--btn)", color: "black", "&:hover": { backgroundColor: "var(--btnHover)" } }}
          onClick={handleDownload}
          endIcon={<DownloadIcon />}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Download"}
        </Button>
      </Box>
      
    </>
  );
}
