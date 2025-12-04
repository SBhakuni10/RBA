import React, { useEffect, useState } from "react";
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
    const client_id= import.meta.env.VITE_GOOGLE_CLIENT_ID;

    // Initialize Google button
    useEffect(() => {
        /* global google */
        if (window.google) {
            google.accounts.id.initialize({
                client_id: client_id,
                callback: handleGoogleResponse
            });

            google.accounts.id.renderButton(
                document.getElementById("googleLoginDiv"),
                { theme: "filled_blue", size: "large", width: 350 }
            );
        }
    }, []);

    // Handle token from Google
    const handleGoogleResponse = async (response) => {
        try {
            dispatch(signInStart());
            setLoading(true);

            const res = await axios.post(`${BASE_URL}/auth/google-login`, {
                credential: response.credential
            });

            dispatch(signInSuccess(res.data.user));

            toast.success("Google Login Successful!", {
                position: "top-left",
                autoClose: 1500,
            });

            navigate("/");
        } catch (error) {
            dispatch(signInFailure(error.message));
            toast.error(error.response?.data?.message || "Google login failed!", {
                position: "top-left",
                autoClose: 1500,
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box style={styles.container}>
            <Box style={styles.form}>
                <Typography variant="h5" mb={2} align="center">
                    Sign In
                </Typography>

                {loading ? (
                    <CircularProgress />
                ) : (
                    <div id="googleLoginDiv"></div>
                )}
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
