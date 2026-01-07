import React from "react";
import {
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Table,
  TableContainer,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  ButtonGroup,
  Paper,
  Divider
} from "@mui/material";
import { useCart } from "../contexts/CartContext";
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';

export default function Cart() {
  const { cart, removeFromCart, updateCart, clearCart } = useCart();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleIncrease = (item) => {
    updateCart(item.id, item.quantity + 1);
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      updateCart(item.id, item.quantity - 1);
    } else {
      removeFromCart(item.id);
    }
  };

  if (cart.length === 0) {
    return (
      <Container sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h5" color="text.secondary">
          Your Cart is Empty
        </Typography>
        <Button variant="contained" href="/products" sx={{ mt: 2 }}>
          Continue Shopping
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Your Cart</Typography>
        <Button 
          variant="outlined" 
          color="error" 
          onClick={clearCart}
        >
          Clear Cart
        </Button>
      </Box>

      <TableContainer component={Paper} sx={{ border: "1px solid #e0e0e0" }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Product</strong></TableCell>
              <TableCell><strong>Price</strong></TableCell>
              <TableCell align="center"><strong>Quantity</strong></TableCell>
              <TableCell><strong>Total</strong></TableCell>
              <TableCell align="center"><strong>Action</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {cart.map((item) => (
              <TableRow key={item.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      style={{ 
                        width: 60, 
                        height: 60, 
                        objectFit: 'contain',
                        border: '1px solid #e0e0e0',
                        borderRadius: 4,
                        padding: 4
                      }} 
                    />
                    <Typography variant="body2" sx={{ maxWidth: 300 }}>
                      {item.title}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body1">
                    ${item.price.toFixed(2)}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                    <IconButton 
                      onClick={() => handleDecrease(item)}
                      size="small"
                      sx={{ 
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        width: 32,
                        height: 32
                      }}
                    >
                      <RemoveIcon fontSize="small" />
                    </IconButton>
                    <Typography 
                      variant="body1" 
                      sx={{ 
                        minWidth: 32,
                        textAlign: 'center',
                        fontWeight: 'bold'
                      }}
                    >
                      {item.quantity}
                    </Typography>
                    <IconButton 
                      onClick={() => handleIncrease(item)}
                      size="small"
                      sx={{ 
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        width: 32,
                        height: 32
                      }}
                    >
                      <AddIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </TableCell>
                <TableCell>
                  <Typography variant="body1" fontWeight="bold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </Typography>
                </TableCell>
                <TableCell align="center">
                  <IconButton 
                    color="error" 
                    onClick={() => removeFromCart(item.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Cart Summary */}
      <Paper sx={{ mt: 3, p: 3, maxWidth: 400, ml: 'auto' }}>
        <Typography variant="h6" gutterBottom>
          Cart Summary
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="body1">Subtotal:</Typography>
          <Typography variant="body1">${total.toFixed(2)}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="body1">Shipping:</Typography>
          <Typography variant="body1" color="success.main">Free</Typography>
        </Box>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h6">Total:</Typography>
          <Typography variant="h6" color="primary">
            ${total.toFixed(2)}
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          fullWidth 
          size="large"
        >
          Proceed to Checkout
        </Button>
      </Paper>
    </Container>
  );
}