"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { signIn } from "next-auth/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { GoogleButton } from "~/app/components/auth/google-button";
import { PasswordField } from "~/app/components/auth/password-field";

import { loginSchema, type LoginInput } from "~/lib/validators/auth";

const OAUTH_ERROR_MESSAGES: Record<string, string> = {
  OAuthAccountNotLinked:
    "This email is already registered with a password. Sign in with your email and password instead.",
};

const getOAuthErrorMessage = (code?: string) => {
  if (!code) return null;
  return (
    OAUTH_ERROR_MESSAGES[code] ?? "Google sign-in failed. Please try again."
  );
};

export function LoginForm({ oauthError }: { oauthError?: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(
    getOAuthErrorMessage(oauthError),
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setError(null);

    const res = await signIn("credentials", {
      ...data,
      redirect: false, // handle the result here instead of a full page reload
    });

    if (res?.error) {
      setError("Invalid email or password");
      return;
    }

    router.push("/");
    router.refresh(); // re-run server components so they see the new session
  };

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Sign in
        </Typography>
        <Typography color="text.secondary">
          Welcome back to Event Planner
        </Typography>
      </div>

      {error && <Alert severity="error">{error}</Alert>}

      <GoogleButton />

      <Divider>or</Divider>

      <Stack
        component="form"
        spacing={2}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          fullWidth
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          fullWidth
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </Button>
      </Stack>

      <Typography variant="body2" sx={{ textAlign: "center" }}>
        Don&apos;t have an account?{" "}
        <Link component={NextLink} href="/register">
          Sign up
        </Link>
      </Typography>
    </Stack>
  );
}
