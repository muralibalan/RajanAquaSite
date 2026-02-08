import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Box,
  Button,
  Chip,
  CardMedia,
} from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { COMPANY_INFO } from "../data/constants";

export default function ProductModal({ open, product, onClose }) {
  if (!product) return null;

  const getWhatsAppUrl = () => {
    const message = `Hi, I want this water purifier.\nModel: ${product.modelName}\nPrice: ${product.price}\nDetails: ${product.description}`;
    return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  const handleWhatsAppClick = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ fontWeight: "bold", fontSize: "1.5rem" }}>
        {product.modelName}
      </DialogTitle>
      <DialogContent dividers>
        <CardMedia
          component="img"
          image={product.image}
          alt={product.modelName}
          sx={{ mb: 2, borderRadius: "8px", maxHeight: "300px" }}
        />

        <Typography variant="body1" sx={{ mb: 2, color: "text.secondary" }}>
          {product.description}
        </Typography>

        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 1 }}>
            Features:
          </Typography>
          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
            {product.features.map((feature, index) => (
              <Chip
                key={index}
                label={feature}
                variant="outlined"
                color="primary"
              />
            ))}
          </Box>
        </Box>

        <Box sx={{ mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", color: "#667eea" }}>
            Price: {product.price}
          </Typography>
        </Box>

        <Box sx={{ mb: 2, p: 1.5, backgroundColor: "#f5f5f5", borderRadius: "8px" }}>
          <Typography variant="subtitle2" sx={{ fontWeight: "bold", mb: 0.5 }}>
            Contact Info:
          </Typography>
          <Typography variant="body2">
            WhatsApp: {COMPANY_INFO.whatsappNumber}
          </Typography>
          <Typography variant="body2">Location: {COMPANY_INFO.location}</Typography>
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2, gap: 1 }}>
        <Button onClick={onClose} variant="outlined">
          Close
        </Button>
        <Button
          onClick={handleWhatsAppClick}
          variant="contained"
          sx={{
            backgroundColor: "#25d366",
            "&:hover": { backgroundColor: "#1fa855" },
          }}
          startIcon={<WhatsAppIcon />}
        >
          Chat on WhatsApp
        </Button>
      </DialogActions>
    </Dialog>
  );
}
