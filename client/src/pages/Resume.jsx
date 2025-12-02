import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ResumeTemplate1 from '../components/ResumeTemplates/Template1';
import ResumeTemplate2 from '../components/ResumeTemplates/Template2';

export default function Resume() {
  const { template } = useParams(); // e.g., template=1
  const [selectedTemplate, setSelectedTemplate] = useState(1);

  useEffect(() => {
    if (template) {
      // Extract the template number after '=' in the URL param
      const templateNumber = parseInt(template.split('=')[1], 10);
      if (templateNumber === 1 || templateNumber === 2) {
        setSelectedTemplate(templateNumber);
      } else {
        setSelectedTemplate(1); // fallback to template 1
      }
    }
  }, [template]);

  return (
    <>
      {selectedTemplate === 1 && <ResumeTemplate1 />}
      {selectedTemplate === 2 && <ResumeTemplate2 />}
    </>
  );
}
