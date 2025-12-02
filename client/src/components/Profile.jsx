import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  Button
} from "@mui/material";
import {
  Email as EmailIcon,
  Phone as PhoneIcon,
  LinkedIn as LinkedInIcon,
  GitHub as GitHubIcon,
  Code as CodeIcon,
  Person as PersonIcon,
  Home as HomeIcon
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../redux/profileSlice";
import { Link } from "react-router-dom";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Profile = () => {
  const dispatch = useDispatch();
  const profile = useSelector(state => state.profileDetails);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateProfile({ [name]: value }));
  };

  const handleSave = () => {
    toast.success("Profile Saved!", {
      position: "top-left",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  };

  return (
    <div style={containerStyle}>
      <Card>
        <CardHeader
          title={
            <Typography variant="h5" align="center" fontWeight="bold">
              Personal Details
            </Typography>
          }
        />
      </Card>

      <CardContent>
        <Grid container spacing={2}>
          {/* First & Last Name */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="First Name"
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <PersonIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Last Name"
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <PersonIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* Email & Mobile */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Mobile"
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <PhoneIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* Address */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Address"
              name="address"
              multiline
              rows={1}
              value={profile.address}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <HomeIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* LinkedIn & Github */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="LinkedIn"
              name="linkedIn"
              value={profile.linkedIn}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <LinkedInIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Github"
              name="github"
              value={profile.github}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <GitHubIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* Codechef, Leetcode, Codeforces */}
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Codechef"
              name="codechef"
              value={profile.codechef}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CodeIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Leetcode"
              name="leetcode"
              value={profile.leetcode}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CodeIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="Codeforces"
              name="codeforces"
              value={profile.codeforces}
              onChange={handleChange}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <CodeIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>

          {/* Save Button */}
          <Grid item xs={12} style={{ marginTop: "20px", textAlign: "right" }}>
            <Button variant="contained" color="primary" onClick={handleSave}>
              Save
            </Button>
          </Grid>

        </Grid>
      </CardContent>

      {/* Link to Education Section */}
      <div style={containerStyles}>
        <Link to="/education" style={linkStyle}>
          <h4>Education Section</h4>
          <ArrowForwardIcon style={iconStyle} />
        </Link>
      </div>
    </div>
  );
};

const containerStyle = {
  marginTop: "30px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const linkStyle = {
  textDecoration: 'none',
  color: 'inherit',
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  gap: '5px',
  padding: '5px',
};

const containerStyles = {
  marginTop: '20px',
  width: '90%',
  display: 'flex',
  justifyContent: 'flex-end',
};

const iconStyle = {
  marginLeft: '5px',
};

export default Profile;
