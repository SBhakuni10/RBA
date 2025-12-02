import React from "react";
import { Box, Paper } from "@mui/material";
import { Outlet } from "react-router-dom";

const ResumeLayout = () => {
  const containerStyle = {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
  };

  const paperStyle = {
    margin: "10px",
    width: "80%",
    padding: "20px",
    backgroundColor: "#fff",
    minHeight: "80vh", // optional: ensures some height if content is short
  };

  return (
    <Box style={containerStyle}>
      <Paper elevation={3} style={paperStyle}>
        <Outlet />
      </Paper>
    </Box>
  );
};

export default ResumeLayout;
