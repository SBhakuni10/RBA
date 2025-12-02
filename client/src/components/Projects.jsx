import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Button,
  Box,
  Tooltip
} from "@mui/material";
import {
  Title as TitleIcon,
  Description as DescriptionIcon,
  Link as LinkIcon,
  Delete as DeleteIcon,
  ArrowForward as ArrowForwardIcon,
  ArrowBack as ArrowBackIcon
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { updateProject, addProject, deleteProject } from "../redux/projectSlice";
import { Link } from "react-router-dom";

const Projects = () => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projectDetails);

  const handleInputChange = (index, event) => {
    const { name, value } = event.target;
    dispatch(updateProject({ index, field: name, value }));
  };

  const handleAddProject = () => dispatch(addProject());
  const handleDeleteProject = (index) => dispatch(deleteProject(index));

  const sampleDescription = (
    <div>
      <p>1. Provide a description of the project.</p>
      <p>Example:</p>
      <p>Streamlined resume creation process using MERN stack.</p>
      <p>Integrated Material-UI and React for an intuitive UI.</p>
      <p>Implemented Redux for centralized state management.</p>
    </div>
  );

  const sampleTechStack = (
    <div>
      <p>1. Provide the tech stack used in the project.</p>
      <p>Example:</p>
      <p>React, Redux, Material-UI, Node.js, Express.js, MongoDB</p>
    </div>
  );

  return (
    <div style={containerStyle}>
      <Card>
        <CardHeader
          title={
            <Typography variant="h5" align="center" fontWeight="bold">
              Projects Details
            </Typography>
          }
        />
      </Card>

      <CardContent>
        {projects?.map((project, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>
            <Grid container spacing={2} alignItems="center">
              {/* Header with delete */}
              <Grid item xs={12} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="h6">Project {index + 1}</Typography>
                <IconButton onClick={() => handleDeleteProject(index)}>
                  <DeleteIcon color="error" />
                </IconButton>
              </Grid>

              {/* Project Title */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Project Title"
                  name="title"
                  value={project.title}
                  onChange={(e) => handleInputChange(index, e)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <TitleIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Project Description */}
              <Grid item xs={12}>
                <Typography sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  Project Description
                  <Tooltip title={sampleDescription} arrow>
                    <span style={{ cursor: 'pointer', fontWeight: 'bold' }}>ℹ️</span>
                  </Tooltip>
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Project Description"
                  name="description"
                  value={project.description}
                  onChange={(e) => handleInputChange(index, e)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <DescriptionIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Project Link */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Project Link"
                  name="link"
                  value={project.link}
                  onChange={(e) => handleInputChange(index, e)}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <LinkIcon />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              {/* Tech Stack */}
              <Grid item xs={12}>
                <Typography sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  Tech Stack
                  <Tooltip title={sampleTechStack} arrow>
                    <span style={{ cursor: 'pointer', fontWeight: 'bold' }}>ℹ️</span>
                  </Tooltip>
                </Typography>
                <TextField
                  fullWidth
                  label="Tech Stack"
                  name="techStack"
                  value={project.techStack}
                  onChange={(e) => handleInputChange(index, e)}
                />
              </Grid>
            </Grid>
          </div>
        ))}

        <Button
          variant="contained"
          onClick={handleAddProject}
          sx={{
            marginTop: "10px",
            float: "right",
            backgroundColor: "var(--btn)",
            color: "black",
            '&:hover': { backgroundColor: "var(--btnHover)" }
          }}
        >
          Add Project
        </Button>
      </CardContent>

      {/* Navigation */}
      <Grid container style={navContainer}>
        <Link to="/education" style={linkStyle}>
          <ArrowBackIcon style={iconStyle} />
          <h4>Education Section</h4>
        </Link>
        <Link to="/experience" style={linkStyle}>
          <h4>Experience Section</h4>
          <ArrowForwardIcon style={iconStyle} />
        </Link>
      </Grid>
    </div>
  );
};

const containerStyle = {
  marginTop: "30px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const navContainer = {
  display: 'flex',
  justifyContent: 'space-between',
  width: '90%',
  marginTop: '20px',
  padding: '0 40px'
};

const linkStyle = {
  textDecoration: 'none',
  color: 'inherit',
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
};

const iconStyle = { marginLeft: '5px', marginRight: '5px' };

export default Projects;
