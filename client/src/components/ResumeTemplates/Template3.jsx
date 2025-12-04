import { Box, Button, CircularProgress, Paper } from "@mui/material";
import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import html2pdf from "html2pdf.js";
import moment from "moment";
import DownloadIcon from "@mui/icons-material/Download";
import "../../styles/resumetemplate3.css";

export default function Template3() {
  const profile = useSelector((state) => state.profileDetails);
  const education = useSelector((state) => state.educationDetails);
  const projects = useSelector((state) => state.projectDetails);
  const experience = useSelector((state) => state.experienceDetails);
  const extra = useSelector((state) => state.extraDetails);

  const [loading, setLoading] = useState(false);
  const resumeRef = useRef();

  const handleDownload = () => {
    const resumeContainer = resumeRef.current;
    if (!resumeContainer) return;

    setLoading(true);

    const opt = {
      margin: 0,
      filename: "resume-template3.pdf",
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(resumeContainer).save().then(() => {
      setLoading(false);
    });
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", padding: "20px" }}>
      <Paper className="template3-container" ref={resumeRef}>
        
        {/* LEFT SIDEBAR */}
        <div className="left-side">
          <div className="profile-pic-box">
            <img
              src={profile.photo}
              alt="Profile"
              className="profile-pic"
            />
          </div>

          <h3 className="sidebar-title">CONTACT</h3>
          <p>📞 {profile.mobile}</p>
          <p>✉️ {profile.email}</p>
          {profile.address && <p>📍 {profile.address}</p>}

          <h3 className="sidebar-title">EDUCATION</h3>
          <div>
            {education.college && (
              <p>
                <strong>{education.college}</strong><br />
                {education.branch} – {education.field}<br />
                {education.startYear} - {education.endYear}
              </p>
            )}
            {education.higherCollege && (
              <p>
                <strong>{education.higherCollege}</strong><br />
                {education.board1}<br />
                {education.startYear2} - {education.endYear2}
              </p>
            )}
            {education.school && (
              <p>
                <strong>{education.school}</strong><br />
                {education.board2}<br />
                {education.startYear3} - {education.endYear3}
              </p>
            )}
          </div>

          <h3 className="sidebar-title">SKILLS</h3>
          <ul>
            {extra?.skills &&
              Object.keys(extra.skills).map((key) =>
                extra.skills[key]?.length > 0 ? (
                  <li key={key}>
                    <strong>{key}: </strong>
                    {extra.skills[key].join(", ")}
                  </li>
                ) : null
              )}
          </ul>

          <h3 className="sidebar-title">LANGUAGES</h3>
          <ul>
            {extra?.languages?.map((lang, i) => (
              <li key={i}>{lang}</li>
            ))}
          </ul>
        </div>

        {/* RIGHT MAIN AREA */}
        <div className="right-side">
          <h1 className="name">
            {profile.firstName} <span>{profile.lastName}</span>
          </h1>
          <p className="designation">{profile.jobTitle}</p>

          <h2 className="section-title">PROFILE</h2>
          <p className="desc">{profile.summary}</p>

          <h2 className="section-title">WORK EXPERIENCE</h2>
          {experience?.length > 0 ? (
            experience.map((exp, i) => (
              <div key={i} className="exp-block">
                <strong>{exp.role}</strong> – {exp.institute}<br />
                <small>
                  {moment(exp.start_date).format("YYYY")} - {moment(exp.end_date).format("YYYY")}
                </small>
                <ul>
                  {exp.desc
                    ?.split("\n")
                    .map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              </div>
            ))
          ) : (
            <p>No experience added</p>
          )}

          <h2 className="section-title">PROJECTS</h2>
          {projects?.length > 0 ? (
            projects.map((p, i) => (
              <div key={i} className="proj-block">
                <strong>{p.title}</strong> {p.link && <a href={p.link}>🔗</a>}
                <p><i>{p.techStack}</i></p>
                <ul>
                  {p.description?.split("\n").map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            ))
          ) : (
            <p>No projects added</p>
          )}

          {(extra?.achievements?.length > 0 || extra?.extraCoCurricular?.length > 0) && (
            <>
              <h2 className="section-title">ACHIEVEMENTS</h2>
              <ul>
                {extra.achievements.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
                {extra.extraCoCurricular.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </Paper>

      {/* Download Button */}
      <Button
        variant="contained"
        sx={{
          marginTop: "20px",
          borderRadius: "20px",
          background: "#1A385A",
          color: "white",
          "&:hover": { background: "#0f253d" },
          width: "200px"
        }}
        onClick={handleDownload}
        endIcon={<DownloadIcon />}
        disabled={loading}
      >
        {loading ? <CircularProgress size={24} color="inherit" /> : "Download"}
      </Button>
    </Box>
  );
}
