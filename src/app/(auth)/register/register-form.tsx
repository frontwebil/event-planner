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
import { useForm } from "react-hook-form";
import { GoogleButton } from "~/app/components/auth/google-button";
import { PasswordField } from "~/app/components/auth/password-field";

import { registerSchema, type RegisterInput } from "~/lib/validators/auth";
import { api } from "~/trpc/react";

export function RegisterForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const registerUser = api.auth.register.useMutation({
    onSuccess: async (_data, variables) => {
      await signIn("credentials", {
        email: variables.email,
        password: variables.password,
        redirect: false,
      });
      router.push("/");
      router.refresh();
    },
  });

  const onSubmit = (data: RegisterInput) => registerUser.mutate(data);

  const isBusy = registerUser.isPending || registerUser.isSuccess;

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Create an account
        </Typography>
        <Typography color="text.secondary">
          Start planning your events
        </Typography>
      </div>

      {registerUser.error && (
        <Alert severity="error">{registerUser.error.message}</Alert>
      )}

      <GoogleButton />

      <Divider>or</Divider>

      <Stack
        component="form"
        spacing={2}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <TextField
          label="Name"
          autoComplete="name"
          fullWidth
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />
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
          autoComplete="new-password"
          fullWidth
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <Button type="submit" variant="contained" size="large" disabled={isBusy}>
          {isBusy ? "Creating account..." : "Sign up"}
        </Button>
      </Stack>

      <Typography variant="body2" sx={{ textAlign: "center" }}>
        Already have an account?{" "}
        <Link component={NextLink} href="/login">
          Sign in
        </Link>
      </Typography>
    </Stack>
  );
}