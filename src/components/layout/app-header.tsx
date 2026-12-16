"use client";

import LogoutIcon from "@mui/icons-material/Logout";
import AppBar from "@mui/material/AppBar";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { signOut } from "next-auth/react";

type Props = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export function AppHeader({ name, email, image }: Props) {
  const displayName = name ?? email ?? "User";

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, flexGrow: 1 }}>
          Event Planner
        </Typography>
        <Avatar
          src={image ?? undefined}
          alt={displayName}
          sx={{ width: 32, height: 32 }}
        >
          {displayName.charAt(0).toUpperCase()}
        </Avatar>
        <Typography
          variant="body2"
          sx={{ display: { xs: "none", sm: "block" } }}
        >
          {displayName}
        </Typography>
        <Button
          color="inherit"
          startIcon={<LogoutIcon />}
          onClick={() => void signOut({ redirectTo: "/login" })}
        >
          Sign out
        </Button>
      </Toolbar>
    </AppBar>
  );
}
