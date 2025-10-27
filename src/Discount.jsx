import React, { useState } from 'react';
import './assets/discount.css';
import Box from '@mui/material/Box';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Typography } from '@mui/material';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';

// Create a red theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#b71c1c', // dark red
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff5252', // bright accent red
    },
  },
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
});

function Discount() {
  const [amount, setAmount] = useState('');
  const [discount, setDiscount] = useState('');
  const [newPrice, setNewPrice] = useState(0);
  const [amountSaved, setamountSaved] = useState(0);
  const [priceDifference, setPriceDifference] = useState(0);

  const handlecalculate = () => {
    const amt = parseFloat(amount) || 0;
    const dis = parseFloat(discount) || 0;
    const saved = (amt * dis) / 100;
    const newp = amt - saved;
    const diff = amt - newp;
    setamountSaved(saved.toFixed(2));
    setPriceDifference(diff.toFixed(2));
    setNewPrice(newp.toFixed(2));
  };

  const handleReset = () => {
    setAmount('');
    setDiscount('');
    setNewPrice('');
    setPriceDifference('');
    setamountSaved('');
  };

  return (
    <ThemeProvider theme={theme}>
      <div className="discount-container">
        

        <Box
          sx={{
            width: '80%',
            maxWidth: 1300,
            height: 500,
            borderRadius: 3,
            display: 'flex',
            bgcolor: '#fff',
            boxShadow: '0 6px 18px rgba(0,0,0,0.25)',
            overflow: 'hidden',
          }}
        >
          {/* Left section */}
          <Box
            sx={{
              flex: 1,
              backgroundColor: '#ffebee',
              borderRight: '3px solid #ef5350',
              p: 4,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Typography
              variant="h4"
              sx={{ mb: 2, fontWeight: 'bold', color: '#b71c1c' }}
            >
              Amount Paid
            </Typography>

            <Typography variant="h6" sx={{ color: '#c62828', mb: 1 }}>
              New Price
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#d50000' }}>
              ₹ {newPrice}
            </Typography>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#c62828' }}>
                Amount Saved
              </Typography>
              <Typography variant="h5" sx={{ color: '#d50000', fontWeight: 600 }}>
                ₹ {amountSaved}
              </Typography>
            </Box>

            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="h6" sx={{ color: '#c62828' }}>
                Price Difference
              </Typography>
              <Typography variant="h5" sx={{ color: '#d50000', fontWeight: 600 }}>
                ₹ {priceDifference}
              </Typography>
            </Box>
          </Box>

          {/* Right section */}
          <Box
            sx={{
              flex: 1,
              backgroundColor: '#fbe9e7',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 3,
            }}
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKiCjYNAJGAdICAifQyivrMREUnkVyRbKGIQ&s"
              alt="Discount Offer"
              style={{ width: '60%',height:"500px", borderRadius: 10, marginBottom: 20 }}
            />

            <TextField
              label="Enter Amount"
              variant="outlined"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              fullWidth
              InputProps={{
                startAdornment: <InputAdornment position="start">₹</InputAdornment>,
              }}
              sx={{
                backgroundColor: '#fff',
                borderRadius: 1,
                mb: 2,
                boxShadow: '0 0 5px rgba(239,83,80,0.3)',
              }}
            />

            <TextField
              label="Enter Discount (%)"
              variant="outlined"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              fullWidth
              sx={{
                backgroundColor: '#fff',
                borderRadius: 1,
                mb: 3,
                boxShadow: '0 0 5px rgba(239,83,80,0.3)',
              }}
            />

            <Box>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#e53935',
                  '&:hover': { backgroundColor: '#c62828' },
                  borderRadius: 2,
                  mr: 2,
                }}
                onClick={handlecalculate}
              >
                CALCULATE
              </Button>
              <Button
                variant="contained"
                sx={{
                  backgroundColor: '#b71c1c',
                  '&:hover': { backgroundColor: '#880e4f' },
                  borderRadius: 2,
                }}
                onClick={handleReset}
              >
                RESET
              </Button>
            </Box>
          </Box>
        </Box>
      </div>
    </ThemeProvider>
  );
}

export default Discount;
