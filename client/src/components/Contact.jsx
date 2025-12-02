import React from "react";
import { Container, Typography, IconButton, Card, CardContent } from "@mui/material";
import { Call, MailOutline, LinkedIn } from "@mui/icons-material";

const Contact = () => {
  const handleSocialMediaClick = (url) => {
    window.open(url, "_blank");
  };

  const contactInfo = [
    {
      icon: <Call />,
      label: "Phone",
      value: "9356678182",
    },
    {
      icon: <MailOutline />,
      label: "Email",
      value: "abhijitkhyade@gmail.com",
    },
    {
      icon: <LinkedIn />,
      label: "LinkedIn",
      value: "Abhijit Khyade",
      url: "https://www.linkedin.com/in/abhijit-khyade-954b9324b",
    },
  ];

  return (
    <Container
      sx={{
        display: "flex",
        justifyContent: "center",
        width: "100%",
        height: "80vh",
        marginTop: "60px",
      }}
    >
      <Card sx={{ maxWidth: 400, margin: "auto", borderRadius: 4, padding: 3 }}>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Contact Us
          </Typography>
          <Typography paragraph>
            If you have any feedback or questions about our application, feel free to contact us.
          </Typography>

          <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
            Contact Information
          </Typography>

          {contactInfo.map((info, idx) => (
            <div
              key={idx}
              style={{ display: "flex", alignItems: "center", gap: "20px", marginTop: idx === 0 ? "0px" : "10px" }}
            >
              <IconButton
                sx={{
                  backgroundColor: "#FFECD6",
                  borderRadius: "50%",
                  padding: "10px",
                }}
                onClick={() => info.url && handleSocialMediaClick(info.url)}
              >
                {info.icon}
              </IconButton>
              <Typography>
                {info.label}: {info.value}
              </Typography>
            </div>
          ))}
        </CardContent>
      </Card>
    </Container>
  );
};

export default Contact;
