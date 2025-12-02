import React, { useEffect } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ResumeAnalyzer from '../components/ResumeAnalyzer';
import axios from 'axios';

import '../styles/LandingPage.css';
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.jpg';

import { BASE_URL } from '../api';
import { updateProfile } from '../redux/profileSlice';
import { updateEducation } from '../redux/educationSlice';
import { updateProject } from '../redux/projectSlice';
import { updateExperience } from '../redux/experienceSlice';
import {
  updateSkills,
  addSkills,
  updateAchievements,
  addAchievements,
  updateExtraCoCurricular,
  addExtraCoCurricular,
  updateCoreSubjects,
  addCoreSubjects
} from '../redux/extraDetailsSlice';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#ff6f61' },
    background: { default: '#ffecd6' },
    text: { primary: '#333', secondary: '#555' },
  },
});

const LandingPage = () => {
  const currentUser = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fetchResumeData = async () => {
    if (!currentUser) return;

    try {
      const { data } = await axios.get(
        `${BASE_URL}/data/get-all-resume-data?id=${currentUser._id}`,
        { headers: { authorization: currentUser.token } }
      );

      const resumeData = data.resumeData[0];
      if (!resumeData) return;

      // Update main slices
      dispatch(updateProfile(resumeData.profile));
      dispatch(updateEducation(resumeData.education[0] || {}));
      dispatch(updateProject(resumeData.projects || []));
      dispatch(updateExperience(resumeData.experience || []));

      // Update extraDetails
      const extra = resumeData.extraDetails || {};

      // Skills
      if (extra.skills) {
        Object.keys(extra.skills).forEach((type) => {
          const values = extra.skills[type] || [];
          values.forEach((val, i) => {
            dispatch(addSkills({ type }));
            dispatch(updateSkills({ type, index: i, value: val }));
          });
        });
      }

      // Achievements
      (extra.achievements || []).forEach((val, i) => {
        dispatch(addAchievements());
        dispatch(updateAchievements({ index: i, value: val }));
      });

      // Extra Co-Curricular
      (extra.extraCoCurricular || []).forEach((val, i) => {
        dispatch(addExtraCoCurricular());
        dispatch(updateExtraCoCurricular({ index: i, value: val }));
      });

      // Core Subjects
      (extra.coreSubjects || []).forEach((val, i) => {
        dispatch(addCoreSubjects());
        dispatch(updateCoreSubjects({ index: i, value: val }));
      });
    } catch (error) {
      console.error("Error fetching resume data:", error);
    }
  };

  useEffect(() => {
    fetchResumeData();
  }, [currentUser]);

  const handleGetStarted = () => navigate('/profile');

  return (
    <ThemeProvider theme={theme}>
      <Box className="box-container">
        <div className="img-container">
          <div className="image-container-1">
            <img src={img1} alt="Landing background 1" className="image-style-1" />
          </div>
          <div className="image-container-2">
            <img src={img2} alt="Landing background 2" className="image-style-2" />
          </div>
          <div className="image-container-3">
            <img src={img3} alt="Landing background 3" className="image-style-3" />
          </div>

          <div className="overlay-text">
            <Container maxWidth="md">
              {/* Landing Header */}
              <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800 }}>
                  Build Your Professional Resume
                </Typography>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <Typography variant="h5" gutterBottom>
                  Create a resume that stands out with our easy-to-use builder
                </Typography>
              </motion.div>

              {/* Get Started Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <Button
                  onClick={handleGetStarted}
                  variant="outlined"
                  size="large"
                  sx={{
                    borderRadius: '30px',
                    color: 'black',
                    backgroundColor: 'var(--btnColor)',
                    '&:hover': { backgroundColor: 'var(--landBtnHover)', border: 'none' },
                    border: 'none',
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  Get Started
                </Button>

                {/* Resume Analyzer Text Inline */}
                <Typography
                  variant="h5"
                  sx={{
                  fontWeight: 900,
                  border: '3px solid #1976d2',
                  display: 'block',
                  backgroundColor: '#1976d2',
                  color: '#fff',       // Make text white for contrast
                  p: 2,
                  mt: 2,
                  cursor: 'default',
                  borderRadius: '12px', // <-- rounded border
                  textAlign: 'center',  // optional: center text
                }}

                >
                  Analyze Your Resume
                </Typography>
                <Typography variant="body1" sx={{ mt: 1, mb: 3 ,fontWeight: 700}}>
                  Upload your resume (PDF or DOCX) to get instant insights about your skills, experience, and overall score.
                </Typography>

                {/* ResumeAnalyzer component */}
                <ResumeAnalyzer token={currentUser?.token} />
              </motion.div>
            </Container>
          </div>
        </div>
      </Box>
    </ThemeProvider>
  );
};

export default LandingPage;
