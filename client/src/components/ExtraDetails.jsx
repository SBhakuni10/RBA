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
import { EmojiEvents, AutoAwesome } from "@mui/icons-material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import axios from "axios";
import { BASE_URL } from "../api";
import 'react-toastify/dist/ReactToastify.css';
import {
  addSkills,
  addAchievements,
  addExtraCoCurricular,
  updateSkills,
  updateAchievements,
  updateExtraCoCurricular,
  deleteSkills,
  deleteAchievements,
  deleteExtraCoCurricular,
} from "../redux/extraDetailsSlice";

// Reusable component for dynamic input list
const DynamicInputList = ({ items, label, type, dispatchAdd, dispatchUpdate, dispatchDelete, icon }) => {
  const dispatch = useDispatch();

  const handleAdd = () => dispatchAdd && dispatch(dispatchAdd());
  const handleChange = (index, value) => dispatchUpdate && dispatch(dispatchUpdate({ index, value }));
  const handleDelete = (index) => dispatchDelete && dispatch(dispatchDelete(index));

  return (
    <div style={{ marginTop: '15px' }}>
      <Typography variant="h6" sx={{ display: 'flex', gap: 2, alignItems: 'center', paddingLeft: '10px' }}>
        {label}
      </Typography>
      <Grid container spacing={2} alignItems="center">
        {items?.map((item, index) => (
          <Grid item md={4} sm={6} xs={12} key={index} style={{ display: 'flex', gap: '4px' }}>
            <TextField
              margin="dense"
              variant="outlined"
              type="text"
              label={`${label} ${index + 1}`}
              style={{ width: "100%" }}
              value={item}
              onChange={(e) => handleChange(index, e.target.value)}
              InputProps={{
                endAdornment: icon && (
                  <InputAdornment position="end">
                    <IconButton>{icon}</IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <IconButton onClick={() => handleDelete(index)}>
              <DeleteIcon color="error" />
            </IconButton>
          </Grid>
        ))}
      </Grid>
      {dispatchAdd && (
        <Button
          variant="contained"
          sx={{ marginTop: '10px', backgroundColor: 'var(--btn)', color: 'black', '&:hover': { backgroundColor: 'var(--btnHover)' } }}
          onClick={handleAdd}
        >
          Add {label}
        </Button>
      )}
    </div>
  );
};

const ExtraDetails = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const extraDetails = useSelector((state) => state.extraDetails);
  const profileData = useSelector((state) => state.profileDetails);
  const educationalData = useSelector((state) => state.educationDetails);
  const projectData = useSelector((state) => state.projectDetails);
  const experienceData = useSelector((state) => state.experienceDetails);
  const extraDetailsData = useSelector((state) => state.extraDetails);
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    const resumeData = { profile: profileData, education: educationalData, projects: projectData, experience: experienceData, extraDetails: extraDetailsData };
    try {
      await axios.post(`${BASE_URL}/data/resume-data?id=${currentUser._id}`, { resumeData }, { headers: { authorization: currentUser.token } });
      toast.success("Data Saved Successfully!", { position: "top-left", autoClose: 1500 });
      setLoading(false);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  };

  return (
    <div style={{ marginTop: 30, display: 'flex', flexDirection: 'column' }}>
      <Card>
        <CardHeader title={<Typography variant="h5" align="center" fontWeight="bold">Extra Details</Typography>} />
      </Card>
      <CardContent>
        <DynamicInputList
          items={extraDetails.skills?.languages}
          label="Languages"
          dispatchAdd={() => addSkills({ type: "languages" })}
          dispatchUpdate={(payload) => updateSkills({ type: "languages", ...payload })}
          dispatchDelete={(index) => deleteSkills({ type: "languages", index })}
        />
        <DynamicInputList
          items={extraDetails.skills?.web}
          label="Web Skills"
          dispatchAdd={() => addSkills({ type: "web" })}
          dispatchUpdate={(payload) => updateSkills({ type: "web", ...payload })}
          dispatchDelete={(index) => deleteSkills({ type: "web", index })}
        />
        <DynamicInputList
          items={extraDetails.achievements}
          label="Achievements"
          icon={<EmojiEvents />}
          dispatchAdd={() => addAchievements()}
          dispatchUpdate={updateAchievements}
          dispatchDelete={deleteAchievements}
        />
        <DynamicInputList
          items={extraDetails.extraCoCurricular}
          label="Extra-Curricular Activities"
          icon={<AutoAwesome />}
          dispatchAdd={() => addExtraCoCurricular()}
          dispatchUpdate={updateExtraCoCurricular}
          dispatchDelete={deleteExtraCoCurricular}
        />
      </CardContent>

      <p style={{ textAlign: 'center', color: 'red' }}>*Please save your data to get edited next time</p>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '15px' }}>
        <Button variant="contained" sx={{ backgroundColor: 'var(--btn)', color: 'black', '&:hover': { backgroundColor: 'var(--btnHover)' } }} onClick={handleSave}>Save Your Data</Button>
      </div>

      <Grid container style={{ padding: '0 40px', marginTop: 20, marginBottom: 20 }}>
        <Link to={'/experience'} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <ArrowBackIcon /> Experience Section
        </Link>
        <Link to={'/templates'} style={{ display: 'flex', alignItems: 'center', gap: 5, marginLeft: 'auto' }}>
          Resume Templates <ArrowForwardIcon />
        </Link>
      </Grid>
    </div>
  );
};

export default ExtraDetails;
