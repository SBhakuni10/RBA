import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import resume1 from '../assets/resume_template1.jpg';
import resume2 from '../assets/resume_template2.jpg';
import resume3 from '../assets/resume_template3.jpg'; // <-- Added Template 3

import '../styles/template.css';

const templates = [
  { id: 1, image: resume1 },
  { id: 2, image: resume2 },
  { id: 3, image: resume3 }  // <-- Added in array
];

const Templates = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const navigate = useNavigate();

  const handleTemplateClick = (templateImage) => {
    setSelectedTemplate(templateImage);
  };

  const handleClosePreview = () => {
    setSelectedTemplate(null);
  };

  const handleUseTemplate = (templateId) => {
    navigate(`/resume/template=${templateId}`);
  };

  return (
    <div className="container">
      <h2 className="heading">Resume Templates</h2>

      <div className="template-container">
        {templates.map((temp) => (
          <div key={temp.id} className="template-card">
            <img
              className="template"
              src={temp.image}
              alt={`Template ${temp.id}`}
              width={280}
              height={380}
              onClick={() => handleTemplateClick(temp.image)}
            />
            <p
              className="use-template-btn"
              onClick={() => handleUseTemplate(temp.id)}
            >
              Use Template
            </p>
          </div>
        ))}
      </div>

      {selectedTemplate && (
        <div className="template-preview-overlay" onClick={handleClosePreview}>
          <div
            className="template-preview"
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative" }}
          >
            <IconButton
              onClick={handleClosePreview}
              style={{ position: 'absolute', top: '10px', right: '10px' }}
            >
              <CloseIcon />
            </IconButton>

            {/* Full Template Preview */}
            <img
              src={selectedTemplate}
              alt="Selected Template"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Templates;
