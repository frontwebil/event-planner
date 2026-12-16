import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { redirect } from "next/navigation";

import { auth } from "~/server/auth";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (session) redirect("/");

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        bgcolor: "grey.100",
        p: 2,
      }}
    >
      <Paper elevation={3} sx={{ width: "100%", maxWidth: 420, p: 4 }}>
        {children}
      </Paper>
    </Box>
  );
}
