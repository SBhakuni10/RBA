import React, { useState } from 'react';
import axios from 'axios';
import { BASE_URL } from '../api';
import { Box, Button, Typography } from '@mui/material';
import { toast } from 'react-toastify';
import { Pie, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function ResumeAnalyzer({ token }) {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return toast.error("Please select a resume file!");
    setLoading(true);

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const { data } = await axios.post(`${BASE_URL}/data/analyze`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${token}`
        }
      });

      toast.success("Resume analyzed successfully!");
      setAnalysis(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  // Chart Data
  const skillData = analysis
    ? {
        labels: analysis.skills,
        datasets: [{
          label: "Skills Found",
          data: analysis.skills.map(() => 1),
          backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4BC0C0", "#9966FF", "#FF9F40"],
        }]
      }
    : null;

  const experienceData = analysis
    ? {
        labels: ["Experience (Years)"],
        datasets: [{
          label: "Experience",
          data: [analysis.experience],
          backgroundColor: ["#36A2EB"],
        }]
      }
    : null;

  const scoreData = analysis
    ? {
        labels: ["Score", "Remaining"],
        datasets: [{
          data: [analysis.score, 100 - analysis.score],
          backgroundColor: ["#FF6384", "#E0E0E0"]
        }]
      }
    : null;

  return (
    <Box sx={{ maxWidth: 700, margin: '40px auto', textAlign: 'center' }}>
      {/* <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Analyze Your Resume
      </Typography> */}

      <input
        type="file"
        accept=".pdf,.docx"
        onChange={e => setFile(e.target.files[0])}
        style={{ margin: '10px 0' }}
      />

      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
        onClick={handleUpload}
        disabled={loading}
      >
        {loading ? "Analyzing..." : "Analyze Resume"}
      </Button>

      {analysis && (
        <Box sx={{ mt: 5 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>Skills Found</Typography>
          <Pie data={skillData} style={{ maxWidth: 350, margin: '20px auto' }} />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 4, mb: 1 }}>Experience</Typography>
          <Bar data={experienceData} options={{ indexAxis: "y" }} style={{ maxWidth: 350, margin: '20px auto' }} />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mt: 4, mb: 1 }}>Score</Typography>
          <Doughnut data={scoreData} style={{ maxWidth: 250, margin: '20px auto' }} />
        </Box>
      )}
    </Box>
  );
}
