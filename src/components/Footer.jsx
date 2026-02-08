import React from "react";
import { Box, Container, Typography, Link, Divider, Grid } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { COMPANY_INFO } from "../data/constants";

export default function Footer() {
  return (
    <Box id="contact" sx={{ backgroundColor: "#1a237e", color: "white", py: 6, width: "100%" }}>
      <Container maxWidth="lg" sx={{ width: "100%", px: { xs: 2, md: 4 } }}>
        <Grid container spacing={4} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, color: "#64b5f6" }}
            >
              {COMPANY_INFO.name}
            </Typography>
            <Typography variant="body2" sx={{ color: "#bdbdbd", mb: 1 }}>
              Providing pure, safe drinking water solutions across Chennai since 2010.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, color: "#64b5f6" }}
            >
              Contact
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
              <WhatsAppIcon sx={{ mr: 1, fontSize: "1.3rem" }} />
              <Link
                href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener"
                sx={{ color: "#64b5f6", textDecoration: "none" }}
              >
                {COMPANY_INFO.whatsappNumber}
              </Link>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1.5 }}>
              <PhoneIcon sx={{ mr: 1, fontSize: "1.3rem" }} />
              <Typography variant="body2">{COMPANY_INFO.phone}</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <LocationOnIcon sx={{ mr: 1, fontSize: "1.3rem" }} />
              <Typography variant="body2">{COMPANY_INFO.location}</Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, color: "#64b5f6" }}
            >
              Service Areas
            </Typography>
            <Typography variant="body2" sx={{ color: "#bdbdbd", mb: 1 }}>
              • Chennai
            </Typography>
            <Typography variant="body2" sx={{ color: "#bdbdbd", mb: 1 }}>
              • Surrounding Areas
            </Typography>
            <Typography variant="body2" sx={{ color: "#bdbdbd" }}>
              • All suburbs
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography
              variant="h6"
              sx={{ fontWeight: "bold", mb: 2, color: "#64b5f6" }}
            >
              Quick Links
            </Typography>
            <Link
              href="#home"
              variant="body2"
              sx={{ color: "#bdbdbd", display: "block", mb: 1, textDecoration: "none" }}
            >
              Home
            </Link>
            <Link
              href="#products"
              variant="body2"
              sx={{ color: "#bdbdbd", display: "block", mb: 1, textDecoration: "none" }}
            >
              Products
            </Link>
            <Link
              href="#about"
              variant="body2"
              sx={{ color: "#bdbdbd", display: "block", textDecoration: "none" }}
            >
              About
            </Link>
          </Grid>
        </Grid>

        <Divider sx={{ backgroundColor: "#424242", my: 3 }} />

        <Typography
          variant="body2"
          sx={{ textAlign: "center", color: "#bdbdbd" }}
        >
          © {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}
