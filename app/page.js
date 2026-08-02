"use client";
import Alert from "@mui/material/Alert";
import { useState } from "react";
import Snackbar from "@mui/material/Snackbar";
import SignUpForm from "@/components/SignUpForm";
import SignInForm from "@/components/SignInForm";
import "./globals.css"
export default function Home() {
  const [signUp, setSignUp] = useState(true);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: null,
    severity: null,
  });
  const handleClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    setSnackbar({ ...snackbar, open: false });
  };
  return (
    <div className="h-screen bg-background flex items-center flex-col lg:flex-row lg:justify-evenly">
      <div className="h-[50vh] lg:h-screen flex justify-center flex-col">
        <h1 className="text-9xl text-text-primary">Taskaat</h1>
        <h5 className="text-text-secondary">welcome to your daily assistant</h5>
      </div>
      <div className="h-[50vh] lg:h-screen flex items-center">
        {signUp ? (
          <SignUpForm setSignUp={setSignUp} setSnackbar={setSnackbar} />
        ) : (
          <SignInForm setSnackbar={setSnackbar} />
        )}
      </div>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={5000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity}>{snackbar.message} </Alert>
      </Snackbar>
    </div>
  );
}
