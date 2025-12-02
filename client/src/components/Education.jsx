import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { Event, School, LocationCity, Grade } from "@mui/icons-material";

import { useDispatch, useSelector } from "react-redux";
import { updateEducation } from "../redux/educationSlice";
import { Link } from "react-router-dom";
import { ArrowForward, ArrowBack } from "@mui/icons-material";

const Education = () => {
  const dispatch = useDispatch();
  const education = useSelector((state) => state.educationDetails);

  const handleChange = (event) => {
    const { name, value } = event.target;
    dispatch(updateEducation({ ...education, [name]: value }));
  };

  const years = Array.from({ length: 30 }, (_, i) => 2030 - i);
  const engineeringFields = ["CS", "IT", "EnTC", "Electrical", "Mechanical", "Civil", "Chemical"];
  const otherFields = ["B.E.", "B.Tech", "BCA", "Bsc", "MBA", "M.Tech"];
  const higherCollegeBoard = ["Maharashtra State Board", "CBSE", "ICSE", "Diploma"];
  const schoolBoard = ["Maharashtra State Board", "CBSE", "ICSE"];

  const textFieldProps = (label, name, value, icon, selectOptions = null) => ({
    margin: "dense",
    variant: "outlined",
    label,
    name,
    value,
    onChange: handleChange,
    style: { width: "100%" },
    InputProps: icon
      ? {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton>{icon}</IconButton>
            </InputAdornment>
          ),
        }
      : undefined,
    select: !!selectOptions,
    children:
      selectOptions &&
      selectOptions.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      )),
  });

  return (
    <div style={{ marginTop: 30, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <Card>
        <CardHeader
          title={
            <Typography variant="h5" align="center" fontWeight="bold">
              Educational Details
            </Typography>
          }
        />
      </Card>
      <CardContent>
        {/* College/University Details */}
        <Typography variant="h6" gutterBottom>
          College/University Details
        </Typography>
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("College Name", "college", education.college, <School />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("Year", "year", education.year, null, ["F.E", "S.E", "T.E", "B.E", ""])}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("Field of Study", "field", education.field, null, [...otherFields, ""])}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("Select Branch", "branch", education.branch, null, [...engineeringFields, ""])}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("Start Year", "startYear", education.startYear, <Event />, [...years, ""])}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("End Year", "endYear", education.endYear, <Event />, [...years, ""])}
            />
          </Grid>
        </Grid>

        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={6}>
            <TextField {...textFieldProps("City", "city", education.city, <LocationCity />)} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField {...textFieldProps("CGPA", "grades", education.grades, <Grade />)} />
          </Grid>
        </Grid>

        {/* Higher Secondary */}
        <Typography variant="h6" gutterBottom mt={3}>
          Higher Secondary (12th) Details
        </Typography>
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("College Name", "higherCollege", education.higherCollege, <School />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("Start Year", "startYear2", education.startYear2, <Event />, [...years, ""])} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("End Year", "endYear2", education.endYear2, <Event />, [...years, ""])} />
          </Grid>
        </Grid>

        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("City", "city2", education.city2, <LocationCity />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("Percentage", "percentage", education.percentage, <Grade />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              {...textFieldProps("Select Board", "board1", education.board1, null, [...higherCollegeBoard, ""])}
            />
          </Grid>
        </Grid>

        {/* Secondary */}
        <Typography variant="h6" gutterBottom mt={3}>
          Secondary (10th) Details
        </Typography>
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("School Name", "school", education.school, <School />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("Start Year", "startYear3", education.startYear3, <Event />, [...years, ""])} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("End Year", "endYear3", education.endYear3, <Event />, [...years, ""])} />
          </Grid>
        </Grid>

        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("City", "city3", education.city3, <LocationCity />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("Percentage", "percentage2", education.percentage2, <Grade />)} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField {...textFieldProps("Select Board", "board2", education.board2, null, [...schoolBoard, ""])} />
          </Grid>
        </Grid>
      </CardContent>

      {/* Navigation Links */}
      <Grid container justifyContent="space-between" style={{ padding: "0 40px", marginBottom: 20 }}>
        <Link to="/profile" style={linkStyle}>
          <ArrowBack style={iconStyle} />
          <Typography>Profile Section</Typography>
        </Link>
        <Link to="/projects" style={linkStyle}>
          <Typography>Project Section</Typography>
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

export default Education;
