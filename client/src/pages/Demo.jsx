import React, { useState, useEffect } from 'react';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import Template1 from '../components/ResumeTemplates/Template1';
import { useSelector } from 'react-redux';

const ResumeViewer = () => {
  const profile = useSelector((state) => state.profileDetails);
  const experience = useSelector((state) => state.experienceDetails); // Example slice
  const education = useSelector((state) => state.educationDetails);   // Example slice
  const projects = useSelector((state) => state.projectDetails);
  const skills = useSelector((state) => state.skillsDetails);
  const achievements = useSelector((state) => state.achievementsDetails);

  const [pdfDataUri, setPdfDataUri] = useState(null);

  const resumeData = {
    name: `${profile.firstName || ''} ${profile.lastName || ''}`,
    email: profile.email || '',
    phone: profile.mobile || '',
    experience: experience || [],
    education: education || [],
    skills: skills || [],
    projects: projects || [],
    achievements: achievements || [],
  };

  useEffect(() => {
    generatePdf(resumeData);
  }, [resumeData]);

  const generatePdf = async (data) => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 12;
    let y = 750;

    const drawText = (text, x, y, options = {}) => {
      page.drawText(text, {
        x,
        y,
        size: options.fontSize || fontSize,
        font,
        color: options.color || rgb(0, 0, 0),
      });
    };

    // Name
    drawText(data.name, 50, y, { fontSize: 18, color: rgb(0, 0, 0) });
    y -= 25;

    // Contact
    drawText(`Email: ${data.email}`, 50, y);
    y -= 18;
    drawText(`Phone: ${data.phone}`, 50, y);
    y -= 25;

    // Experience
    if (data.experience.length) {
      drawText('Experience:', 50, y, { fontSize: 14, color: rgb(0, 0, 0) });
      y -= 20;
      data.experience.forEach(exp => {
        drawText(`${exp.position} at ${exp.company} (${exp.duration})`, 70, y);
        y -= 18;
        exp.responsibilities?.forEach(res => {
          drawText(`- ${res}`, 90, y);
          y -= 16;
        });
        y -= 10;
      });
    }

    // Education
    if (data.education.length) {
      drawText('Education:', 50, y, { fontSize: 14 });
      y -= 20;
      data.education.forEach(edu => {
        drawText(`${edu.degree} - ${edu.institution} (${edu.year})`, 70, y);
        y -= 18;
      });
      y -= 10;
    }

    // Skills
    if (data.skills.length) {
      drawText('Skills:', 50, y, { fontSize: 14 });
      y -= 20;
      data.skills.forEach(skill => {
        drawText(`- ${skill}`, 70, y);
        y -= 16;
      });
      y -= 10;
    }

    // Projects
    if (data.projects.length) {
      drawText('Projects:', 50, y, { fontSize: 14 });
      y -= 20;
      data.projects.forEach(proj => {
        drawText(`${proj.name} (${proj.year}) - ${proj.description}`, 70, y);
        y -= 18;
      });
      y -= 10;
    }

    // Achievements
    if (data.achievements.length) {
      drawText('Achievements:', 50, y, { fontSize: 14 });
      y -= 20;
      data.achievements.forEach(ach => {
        drawText(`- ${ach}`, 70, y);
        y -= 16;
      });
    }

    const pdfBytes = await pdfDoc.save();
    const base64 = arrayBufferToBase64(pdfBytes);
    setPdfDataUri(`data:application/pdf;base64,${base64}`);
  };

  const arrayBufferToBase64 = (buffer) => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    bytes.forEach(b => binary += String.fromCharCode(b));
    return window.btoa(binary);
  };

  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      {/* Left - Editor */}
      <div style={{ flex: 1, padding: 20, borderRight: '1px solid #ccc' }}>
        <Template1 />
      </div>

      {/* Right - PDF Viewer */}
      <div style={{ flex: 1, padding: 20, overflow: 'auto' }}>
        <h2>PDF Preview</h2>
        {pdfDataUri && (
          <iframe
            src={pdfDataUri}
            title="PDF Preview"
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        )}
      </div>
    </div>
  );
};

export default ResumeViewer;
