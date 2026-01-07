import React, { useState, useEffect } from "react";
import { api } from "../api/api";
import {
  Container,
  Box,
  Typography,
  Card,
  CardHeader,
  CardMedia,
  CardActions,
  Button
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import SideBar from "../components/Sidebar";
import { useCart } from "../contexts/CartContext";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const { cart, addToCart, updateCart } = useCart();

  useEffect(() => {
    fetchProducts("all");
  }, []);

  const fetchProducts = async (category) => {
    let url = "/products";

    if (category && category !== "all") {
      url = `/products/category/${category}`;
    }

    const res = await api.get(url);
    setProducts(res.data.products || res.data || []);
  };

  const getQuantity = (id) => {
    return cart.find((item) => item.id === id)?.quantity || 0;
  };

  const removeProducts = (id, e) => {
    e.stopPropagation();
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <Container sx={{ display: "flex", gap: 3, mt: 3 }}>
      
      {/* Sidebar */}
      <SideBar onSelect={fetchProducts} />

      {/* Products */}
      <Box sx={{ flex: 1 }}>
        <Typography variant="h4" textAlign="center" mb={3}>
          Product List
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2
          }}
        >
          {products.map((p) => (
            <Card
              key={p.id}
              sx={{
                width: 220,
                cursor: "pointer",
                transition: "transform 0.3s ease",
                "&:hover": { transform: "translateY(-8px)" }
              }}
              onClick={() => navigate(`/details/${p.id}`)}
            >
              <CardMedia
                component="img"
                image={p.image || p.thumbnail || p.images?.[0]}
                sx={{ objectFit: "contain", height: 180 }}
              />

              <CardHeader
                title={p.title}
                titleTypographyProps={{
                  fontSize: "14px",
                  noWrap: true
                }}
              />

              <CardActions sx={{ display: "flex", gap: 1 }}>
                {getQuantity(p.id) === 0 ? (
                  <Button
                    size="small"
                    variant="contained"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(p);
                    }}
                  >
                    Add to Cart
                  </Button>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1
                    }}
                  >
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateCart(p.id, getQuantity(p.id) - 1);
                      }}
                    >
                      -
                    </Button>

                    <Typography>
                      {getQuantity(p.id)}
                    </Typography>

                    <Button
                      size="small"
                      variant="outlined"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateCart(p.id, getQuantity(p.id) + 1);
                      }}
                    >
                      +
                    </Button>
                  </Box>
                )}

                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  onClick={(e) => removeProducts(p.id, e)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      </Box>
    </Container>
  );
}
