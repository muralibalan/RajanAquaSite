import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Box,
} from "@mui/material";
import { COMPANY_INFO, NAV_ITEMS } from "../data/constants";

export default function Header() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#1976d2", width: "100%" }}>
      <Toolbar sx={{ width: "100%", px: { xs: 1, md: 2 } }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            fontSize: "1.5rem",
            cursor: "pointer",
            flex: 1,
            color: "white",
          }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          {COMPANY_INFO.name}
        </Typography>
        <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 2 }}>
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.label}
              color="inherit"
              onClick={() => scrollToSection(item.href.slice(1))}
              sx={{ textTransform: "none", fontSize: "1rem" }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
