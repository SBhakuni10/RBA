import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { signInStart, signInSuccess, signInFailure } from "../../redux/userSlice";
import axios from "axios";
import { toast } from "react-toastify";
import { BASE_URL } from "../../api";
import { CircularProgress, Box, Button, Typography } from "@mui/material";

export default function SignIn() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleGoogleLogin = async () => {
        try {
            dispatch(signInStart());
            setLoading(true);

            // Dummy Google user (replace with real Google OAuth later)
            const googleUser = {
                email: "test@gmail.com",
                username: "Test User",
                avatar: "https://i.pravatar.cc/150?img=5"
            };

            const response = await axios.post(`${BASE_URL}/auth/google-sign-in`, googleUser);

            dispatch(signInSuccess(response.data.user));

            toast.success(response.data.message || "Google Login successful!", {
                position: "top-left",
                autoClose: 1500,
            });

            setLoading(false);
            navigate("/");
        } catch (error) {
            setLoading(false);
            dispatch(signInFailure(error.message));
            toast.error(error.response?.data?.message || "Google login failed!", {
                position: "top-left",
                autoClose: 1500,
            });
        }
    };

    return (
        <Box style={styles.container}>
            <Box style={styles.form}>
                <Typography variant="h5" mb={2} align="center">Sign In</Typography>

                <Button
                    variant="contained"
                    fullWidth
                    style={{ backgroundColor: "#4285F4", color: "white" }}
                    onClick={handleGoogleLogin}
                    disabled={loading}
                >
                    {loading ? <CircularProgress size={24} /> : "Continue with Google"}
                </Button>
            </Box>
        </Box>
    );
}

const styles = {
    container: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "85vh",
    },
    form: {
        width: "400px",
        padding: "30px",
        borderRadius: "8px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        backgroundColor: "#fff",
        textAlign: "center",
    },
};
