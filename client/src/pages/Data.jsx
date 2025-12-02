import React from "react";
import { Box, Paper, Typography, List, ListItem } from "@mui/material";
import "../styles/resumetemplate1.css"; // Your custom CSS

const Data = ({ resumeData }) => {
    if (!resumeData) return null;

    return (
        <Paper elevation={3} className="resume-container">
            <Box p={3}>
                {/* Name */}
                <Typography variant="h3" className="name-heading" gutterBottom>
                    {resumeData.name}
                </Typography>

                {/* Contact Details */}
                <Box className="user-detail" mb={2}>
                    <Typography className="data">
                        <strong>Email:</strong> {resumeData.email}
                    </Typography>
                    <Typography className="data">
                        <strong>Phone:</strong> {resumeData.phone}
                    </Typography>
                </Box>

                {/* Experience Section */}
                <Typography variant="h5" className="section-heading" gutterBottom>
                    Experience
                </Typography>
                {resumeData.experience?.map((exp, index) => (
                    <Box key={index} mb={1}>
                        <Typography variant="subtitle1">
                            {exp.position} at {exp.company} ({exp.duration})
                        </Typography>
                        <List dense>
                            {exp.responsibilities?.map((res, idx) => (
                                <ListItem key={idx} style={{ display: 'list-item', paddingLeft: '20px' }}>
                                    {res}
                                </ListItem>
                            ))}
                        </List>
                    </Box>
                ))}

                {/* Education Section */}
                <Typography variant="h5" className="section-heading" gutterBottom>
                    Education
                </Typography>
                {resumeData.education?.map((edu, index) => (
                    <Typography key={index} variant="body1">
                        {edu.degree} - {edu.institution} ({edu.year})
                    </Typography>
                ))}

                {/* Skills Section */}
                <Typography variant="h5" className="section-heading" gutterBottom>
                    Skills
                </Typography>
                <List dense>
                    {resumeData.skills?.map((skill, index) => (
                        <ListItem key={index} style={{ display: 'list-item', paddingLeft: '20px' }}>
                            {skill}
                        </ListItem>
                    ))}
                </List>

                {/* Projects Section */}
                <Typography variant="h5" className="section-heading" gutterBottom>
                    Projects
                </Typography>
                {resumeData.projects?.map((project, index) => (
                    <Typography key={index} variant="body1" mb={1}>
                        {project.name} ({project.year}) - {project.description}
                    </Typography>
                ))}

                {/* Achievements Section */}
                <Typography variant="h5" className="section-heading" gutterBottom>
                    Achievements
                </Typography>
                <List dense>
                    {resumeData.achievements?.map((achievement, index) => (
                        <ListItem key={index} style={{ display: 'list-item', paddingLeft: '20px' }}>
                            {achievement}
                        </ListItem>
                    ))}
                </List>
            </Box>
        </Paper>
    );
};

export default Data;
