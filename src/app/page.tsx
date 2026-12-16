import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { auth } from "~/server/auth";

export default async function Home() {
  const session = await auth();

  return (
    <Box
      sx={{
        p: 4,
        display: "flex",
        flexDirection: "column",
        gap: 2,
        alignItems: "flex-start",
      }}
    >
      <Typography variant="h4">Event Planner</Typography>

      {session ? (
        <Typography>
          Signed in as {session.user.name ?? session.user.email}
        </Typography>
      ) : (
        <Typography>You are not signed in</Typography>
      )}

      <Button
        variant="contained"
        component={Link}
        href={session ? "/api/auth/signout" : "/api/auth/signin"}
      >
        {session ? "Sign out" : "Sign in"}
      </Button>
    </Box>
  );
}
