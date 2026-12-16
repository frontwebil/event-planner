"use client";

import GoogleIcon from "@mui/icons-material/Google";
import Button from "@mui/material/Button";
import { signIn } from "next-auth/react";
import { useState } from "react";

export function GoogleButton() {
  const [loading, setLoading] = useState(false);

  return (
    <Button
      fullWidth
      variant="outlined"
      size="large"
      startIcon={<GoogleIcon />}
      disabled={loading}
      onClick={() => {
        setLoading(true);
        void signIn("google", { redirectTo: "/" });
      }}
    >
      Continue with Google
    </Button>
  );
}
