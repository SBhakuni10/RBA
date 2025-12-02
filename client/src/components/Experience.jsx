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
  Tooltip,
} from "@mui/material";
import { CorporateFare, Description } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { addExperience, updateExperience, deleteExperience } from "../redux/experienceSlice";
import { Link } from "react-router-dom";
import { ArrowForward, ArrowBack } from "@mui/icons-material";

const Experience = () => {
  const dispatch = useDispatch();
  const experiences = useSelector((state) => state.experienceDetails);

  const handleInputChange = (index, event, content) => {
    if (event) {
      const { name, value } = event.target;
      dispatch(updateExperience({ index, field: name, value }));
    } else {
      dispatch(updateExperience({ index, field: "desc", value: content }));
    }
  };

  const handleAddExperience = () => {
    dispatch(addExperience());
  };

  const handleDeleteExperience = (index) => {
    dispatch(deleteExperience(index));
  };

  const textFieldProps = (label, name, value, icon = null, multiline = false, rows = 1, type = "text") => ({
    margin: "dense",
    variant: "outlined",
    label,
    name,
    value,
    onChange: (event) => handleInputChange(index, event),
    style: { width: "100%" },
    type,
    multiline,
    rows,
    InputProps: icon
      ? {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton>{icon}</IconButton>
            </InputAdornment>
          ),
        }
      : undefined,
  });

  const contentExpr = (
    <Box>
      <p>1. Provide description of the project.</p>
      <p>eg.</p>
      <p>Streamlined project management process using MERN stack.</p>
      <p>Integrated Material-UI and React for intuitive UI.</p>
      <p>Implemented Redux for centralized state management and seamless data flow.</p>
    </Box>
  );

  return (
    <div style={{ marginTop: 30, display: "flex", flexDirection: "column" }}>
      <Card>
        <CardHeader
          title={
            <Typography variant="h5" align="center" fontWeight="bold">
              Experience Details
            </Typography>
          }
        />
      </Card>
      <CardContent>
        {experiences?.map((experience, index) => (
          <div key={index}>
            <Grid container justifyContent="space-between" alignItems="center">
              <Typography variant="h5">Experience {index + 1}</Typography>
              <IconButton onClick={() => handleDeleteExperience(index)}>
                <DeleteIcon color="error" />
              </IconButton>
            </Grid>

            <Grid container spacing={2} mt={1}>
              <Grid item xs={12}>
                <TextField
                  margin="dense"
                  variant="outlined"
                  name="role"
                  label="Role"
                  value={experience.role}
                  onChange={(event) => handleInputChange(index, event)}
                  style={{ width: "100%" }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  margin="dense"
                  variant="outlined"
                  name="institute"
                  label="Institute/Organisation"
                  value={experience.institute}
                  onChange={(event) => handleInputChange(index, event)}
                  style={{ width: "100%" }}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  type="date"
                  name="start_date"
                  label="Start Date"
                  value={experience.start_date}
                  onChange={(event) => handleInputChange(index, event)}
                  style={{ width: "100%" }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={6}>
                <TextField
                  type="date"
                  name="end_date"
                  label="End Date"
                  value={experience.end_date}
                  onChange={(event) => handleInputChange(index, event)}
                  style={{ width: "100%" }}
                  InputLabelProps={{ shrink: true }}
                />
              </Grid>

              <Grid item xs={12}>
                <Typography sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  Description
                  <div style={{ display: "flex", gap: 5 }}>
                    <Tooltip title={<Box sx={{ p: 1, fontSize: "0.9rem" }}>Use next line for each new sentence</Box>}>
                      <Typography>?</Typography>
                    </Tooltip>
                    <Tooltip title={contentExpr}>
                      <Typography>ℹ️</Typography>
                    </Tooltip>
                  </div>
                </Typography>

                <TextField
                  margin="dense"
                  variant="outlined"
                  name="desc"
                  label="Description"
                  multiline
                  rows={4}
                  value={experience.desc}
                  onChange={(event) => handleInputChange(index, event)}
                  style={{ width: "100%" }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton>
                          <Description />
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>
            </Grid>
          </div>
        ))}

        <Button
          variant="contained"
          sx={{
            mt: 2,
            float: "right",
            backgroundColor: "var(--btn)",
            color: "black",
            "&:hover": { backgroundColor: "var(--btnHover)" },
          }}
          onClick={handleAddExperience}
        >
          Add Experience
        </Button>
      </CardContent>

      <Grid container justifyContent="space-between" style={{ padding: "0 40px", marginBottom: 20 }}>
        <Link to="/projects" style={linkStyle}>
          <ArrowBack style={iconStyle} />
          <Typography>Project Section</Typography>
        </Link>
        <Link to="/extraDetails" style={linkStyle}>
          <Typography>Extra Details Section</Typography>
          <ArrowForward style={iconStyle} />
        </Link>
      </Grid>
    </div>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "inherit",
  display: "flex",
  alignItems: "center",
  gap: "5px",
};

const iconStyle = {
  verticalAlign: "middle",
  marginLeft: "5px",
};

export default Experience;
