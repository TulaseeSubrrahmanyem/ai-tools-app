import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
} from "@mui/material";

export default function Header() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);

  // ✅ Check if user is logged in (read cookie)
  useEffect(() => {
    const token = Cookies.get("authToken");
    const userType = Cookies.get("userType"); // optional: if you store account type in cookie
    const email = Cookies.get("userEmail");

    if (token) {
      setUser({
        email: email || "User",
        type: userType || "Standard",
      });
    } else {
      setUser(null);
    }
  }, []);

  // ✅ Menu handlers
  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    Cookies.remove("authToken");
    Cookies.remove("supabaseSession");
    Cookies.remove("userType");
    Cookies.remove("userEmail");
    setUser(null);
    handleMenuClose();
    navigate("/login");
  };

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo / Brand */}
        <Typography
          variant="h6"
          component="div"
          sx={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          🚀 MyApp
        </Typography>

        {/* Right side */}
        {user ? (
          <Box>
            <IconButton onClick={handleMenuOpen} color="inherit">
              <Avatar>{user.email[0].toUpperCase()}</Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
            >
              <MenuItem disabled>
                {user.type} – {user.email}
              </MenuItem>
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </Box>
        ) : (
          <Button color="inherit" onClick={() => navigate("/login")}>
            Login
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
}
