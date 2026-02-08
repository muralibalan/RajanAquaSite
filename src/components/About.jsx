import React from "react";
import { Container, Box, Typography, Paper } from "@mui/material";
import { ABOUT_TEXT, COMPANY_INFO } from "../data/constants";

export default function About() {
  return (
    <Box id="about" sx={{ py: 6, backgroundColor: "white", width: "100%" }}>
      <Container maxWidth="md" sx={{ width: "100%", px: { xs: 2, md: 4 } }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            mb: 4,
            color: "#333",
          }}
        >
          About {COMPANY_INFO.name}
        </Typography>

        <Paper elevation={2} sx={{ p: 4, backgroundColor: "#f5f9ff" }}>
          <Typography
            variant="body1"
            sx={{
              lineHeight: 1.8,
              color: "text.primary",
              mb: 3,
              textAlign: "justify",
            }}
          >
            {ABOUT_TEXT}
          </Typography>

          <Box sx={{ backgroundColor: "white", p: 3, borderRadius: "8px", mt: 3 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, color: "#667eea" }}
            >
              Why Choose Rajan Aqua?
            </Typography>
            <ul style={{ lineHeight: 1.8, color: "#555" }}>
              <li>
                <strong>Advanced Technology:</strong> Latest RO, UV, and alkaline
                purification systems
              </li>
              <li>
                <strong>Quality Assurance:</strong> All products certified and tested
              </li>
              <li>
                <strong>Expert Installation:</strong> Professional setup and maintenance
              </li>
              <li>
                <strong>Lifetime Support:</strong> Dedicated after-sales service team
              </li>
              <li>
                <strong>Affordable Pricing:</strong> Competitive prices with flexible
                payment options
              </li>
              <li>
                <strong>Warranty:</strong> Extended warranty coverage on all models
              </li>
            </ul>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
