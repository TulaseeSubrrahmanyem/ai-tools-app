import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  CircularProgress,
  Box,
  Typography,
  Paper,
} from "@mui/material";
import { getRequest, postRequest } from "../utils/api";
export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "", rememberMe: false });
  const [errors, setErrors] = useState({ email: "", password: "", general: "" });
  const [loading, setLoading] = useState(false);

  // ✅ Local frontend validation
  const validate = () => {
    let valid = true;
    let newErrors = { email: "", password: "", general: "" };

    if (!form.email) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
      valid = false;
    }

    if (!form.password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

const handleLogin = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  setErrors({ email: "", password: "", general: "" });
  setLoading(true);

  try {
    // call API
    const data = await postRequest("/login", form);

    // ✅ success check (your backend sends msg: "Login Success")
    if (data.msg === "Login Success" && data.data) {
      const { token, expirationDays, supabaseSession } = data.data;

      // Store tokens in cookies
      Cookies.set("authToken", token, {
        expires: expirationDays,
        secure: true,
        sameSite: "strict",
      });

      Cookies.set("supabaseSession", supabaseSession, {
        expires: expirationDays,
        secure: true,
        sameSite: "strict",
      });

      navigate("/"); // redirect
    } else {
      // show backend error
      if (data.field === "email") {
        setErrors((prev) => ({ ...prev, email: data.message }));
      } else if (data.field === "password") {
        setErrors((prev) => ({ ...prev, password: data.message }));
      } else {
        setErrors((prev) => ({
          ...prev,
          general: data.message || "Login failed",
        }));
      }
    }
  } catch (error) {
    setErrors((prev) => ({
      ...prev,
      general: "Something went wrong. Please try again.",
    }));
  } finally {
    setLoading(false);
  }
};


  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      bgcolor="#f4f6f8"
    >
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, width: "100%" }}>
        <Typography variant="h5" align="center" gutterBottom>
          Login
        </Typography>

        <form onSubmit={handleLogin}>
          <TextField
            label="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            fullWidth
            margin="normal"
            error={!!errors.email}
            helperText={errors.email || " "}  
          />

          <TextField
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            fullWidth
            margin="normal"
            error={!!errors.password}
            helperText={errors.password || " "}
          />

          <FormControlLabel
            control={
              <Checkbox
                checked={form.rememberMe}
                onChange={(e) => setForm({ ...form, rememberMe: e.target.checked })}
              />
            }
            label="Remember Me"
          />

          {errors.general && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {errors.general || ""}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Login"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
