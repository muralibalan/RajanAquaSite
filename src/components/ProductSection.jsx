import React, { useState } from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";
import { products } from "../data/products";

export default function ProductSection() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleViewDetails = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <Box id="products" sx={{ py: 6, backgroundColor: "#f9f9f9", width: "100%" }}>
      <Container maxWidth="lg" sx={{ width: "100%", px: { xs: 2, md: 4 } }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            textAlign: "center",
            mb: 1,
            color: "#333",
          }}
        >
          Our Products
        </Typography>
        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            mb: 4,
            color: "text.secondary",
          }}
        >
          Explore our range of advanced water purification systems designed for your needs
        </Typography>

        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard
                product={product}
                onViewDetails={handleViewDetails}
              />
            </Grid>
          ))}
        </Grid>
      </Container>

      <ProductModal
        open={modalOpen}
        product={selectedProduct}
        onClose={handleCloseModal}
      />
    </Box>
  );
}
