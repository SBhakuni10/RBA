import { Box, Button, Paper, Typography, CircularProgress } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import Confetti from "react-confetti";
import github from "../../assets/github.png";
import leetcode from "../../assets/leetcode.png";
import codechef from "../../assets/codechef.png";
import codeforces from "../../assets/codeforces.png";
import DownloadIcon from "@mui/icons-material/Download";
import "../../styles/resumetemplate1.css";
import { Link } from "react-router-dom";
import moment from "moment";
import html2pdf from "html2pdf.js";
import Feedback from "../Feedback";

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

  const handleDownload = () => {
    const resumeContainer = document.querySelector(".resume-container");
    if (!resumeContainer) return console.error("Resume container not found.");

    setLoading(true);
    const opt = {
      margin: 0.1,
      filename: "user-resume.pdf",
      image: { type: "jpeg", quality: 1.0 },
      html2canvas: { scale: 4 },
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
    height: "1123px",
    maxHeight: "1123px",
    padding: "1rem 2rem",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.3)",
    backgroundColor: "#ffffff",
    display: "flex",
    flexDirection: "column",
  };

  const externalLinks = [
    { name: "github", icon: github, url: profile.github },
    { name: "leetcode", icon: leetcode, url: profile.leetcode },
    { name: "codechef", icon: codechef, url: profile.codechef },
    { name: "codeforces", icon: codeforces, url: profile.codeforces },
  ];

  return (
    <>
      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        numberOfPieces={congratsVisible ? 600 : 0}
      />

      <Box sx={{ display: "flex", justifyContent: "center", flexDirection: "column", margin: "2vw" }}>
        <Paper className="resume-container" elevation={2} style={customStyle} ref={ref}>
          <Box>
            {/* Heading */}
            <h1 className="name-heading">{profile.firstName} {profile.lastName}</h1>

            {/* Contact Info */}
            <div className="user-detail">
              <div className="data"><p><i className="fa-solid fa-phone" /></p><p className="sub-heading">{profile.mobile}</p></div>
              <div className="data"><p><i className="fa-solid fa-envelope" /></p><p className="sub-heading">{profile.email}</p></div>
              <div className="data"><p><i className="fa-solid fa-map-marker" /></p><p className="sub-heading">{profile.address}</p></div>
            </div>

            <div className="resume-content">
              {/* Left Section */}
              <div className="left-section">
                {/* Education */}
                <div className="education-info">
                  <div className="heading">Education</div>
                  <hr />
                  {/* College */}
                  <div className="info">
                    <div className="college">{education.college}</div>
                    <div className="clg-details">
                      <div className="clg-degree">{education.year} {education.branch} Engineering</div>
                      <div className="meta-data">
                        <div className="dates"><i className="fa-solid fa-calendar" />{education.startYear}-{education.endYear}</div>
                        <div className="locality"><i className="fa-solid fa-map-marker" />{education.city}</div>
                      </div>
                      <div className="grade">{education?.grades && <p>CGPA: {education.grades}</p>}</div>
                    </div>
                  </div>
                  {/* Higher College */}
                  <div className="info">
                    <div className="higher-clg">{education.higherCollege}</div>
                    <div className="clg-details">
                      <div className="meta-data">
                        <div className="dates"><i className="fa-solid fa-calendar" />{education.startYear2}-{education.endYear2}</div>
                        <div className="locality"><i className="fa-solid fa-map-marker" />{education.city2}</div>
                      </div>
                      <div className="grade">{education?.percentage && <p>Percentage: {education.percentage}%</p>}</div>
                    </div>
                  </div>
                  {/* School */}
                  <div className="info">
                    <div className="school">{education.school}</div>
                    <div className="school-details">
                      <div className="meta-data">
                        <div className="dates"><i className="fa-solid fa-calendar" />{education.startYear3}-{education.endYear3}</div>
                        <div className="locality"><i className="fa-solid fa-map-marker" />{education.city3}</div>
                      </div>
                      <div className="grade">{education?.percentage2 && <p>Percentage: {education.percentage2}%</p>}</div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                {extraDetails?.skills && Object.keys(extraDetails.skills).length > 0 && (
                  <div className="skills">
                    <div className="heading">Skills</div>
                    <hr />
                    {Object.keys(extraDetails.skills).map((key) => (
                      extraDetails.skills[key]?.length > 0 && (
                        <div key={key}>
                          <h4 className="skill-names">{key.charAt(0).toUpperCase() + key.slice(1)}:</h4>
                          <ul className="sk">
                            {extraDetails.skills[key].map((skill, idx) => <li key={idx}>{skill}</li>)}
                          </ul>
                        </div>
                      )
                    ))}
                  </div>
                )}

                {/* Coding Links */}
                <div className="links">
                  <div className="heading">Coding Profile</div>
                  <hr />
                  <div className="linkSets">
                    {externalLinks.map((link) => link.url && (
                      <div className="link-item" key={link.name}>
                        <img src={link.icon} alt={link.name} />
                        <div className="ls">
                          <a href={link.url} className="link" target="_blank" rel="noopener noreferrer">
                            {profile.lastName.length > 6
                              ? profile.firstName?.toLowerCase()
                              : `${profile.firstName[0]?.toLowerCase()}_${profile.lastName?.toLowerCase()}`}
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Section */}
              <div className="right-section">
                {/* Experience */}
                {experience?.length > 0 && (
                  <div className="experience">
                    <div className="heading">Experience</div>
                    <hr />
                    {experience.map((exp, idx) => (
                      <div key={idx}>
                        <div className="role-date">
                          <p id="role">{exp.role}</p>
                          <p id="date">{moment(exp.start_date).format("MMM-YYYY")} - {moment(exp.end_date).format("MMM-YYYY")}</p>
                        </div>
                        <div className="company"><p>At {exp.institute}</p></div>
                        <div className="expr-desc">
                          <ul>
                            {exp.desc?.split("\n").map((line, i) => <li key={i}>{line}</li>)}
                          </ul>
                        </div>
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
                      <div key={idx}>
                        <div className="project-names">
                          <p>{proj.title}</p>
                          {proj.link && <a href={proj.link} target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-link"></i></a>}
                        </div>
                        <p id="tech-stacks">{proj.techStack}</p>
                        <div className="project-descs">
                          <ul>
                            {proj.description?.split("\n").map((line, i) => <li key={i}>{line}</li>)}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Achievements */}
                {extraDetails?.achievements?.length > 0 && (
                  <div className="achievements">
                    <div className="heading">Achievements</div>
                    <hr />
                    <ul>{extraDetails.achievements.map((ach, idx) => <li key={idx}>{ach}</li>)}</ul>
                  </div>
                )}

                {/* Extra Curricular */}
                {extraDetails?.extraCoCurricular?.length > 0 && (
                  <div className="extra-curricular">
                    <div className="heading">Extra Curricular</div>
                    <hr />
                    <ul>{extraDetails.extraCoCurricular.map((ex, idx) => <li key={idx}>{ex}</li>)}</ul>
                  </div>
                )}
              </div>
            </div>
          </Box>
        </Paper>

        {/* Download Button */}
        <Button
          variant="contained"
          sx={{
            margin: "20px",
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
