import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { COMPANY_INFO } from "../data/constants";

export default function Hero() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <Box
      id="home"
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        color: "white",
        py: { xs: 8, md: 12 },
        textAlign: "center",
        width: "100%",
      }}
    >
      <Container maxWidth="lg" sx={{ width: "100%", px: { xs: 2, md: 4 } }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: "bold",
            mb: 2,
            fontSize: { xs: "1.8rem", md: "2.5rem" },
          }}
        >
          {COMPANY_INFO.tagline}
        </Typography>
        <Typography
          variant="h6"
          sx={{
            mb: 4,
            fontSize: { xs: "1rem", md: "1.25rem" },
            opacity: 0.9,
          }}
        >
          {COMPANY_INFO.subTagline}
        </Typography>
        <Button
          variant="contained"
          size="large"
          sx={{
            backgroundColor: "white",
            color: "#667eea",
            fontWeight: "bold",
            px: 4,
            py: 1.5,
            fontSize: "1.1rem",
            "&:hover": {
              backgroundColor: "#f0f0f0",
            },
          }}
          onClick={() => scrollToSection("products")}
        >
          Explore Our Products
        </Button>
      </Container>
    </Box>
  );
}
