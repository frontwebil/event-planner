"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#3f51b5" },
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Roboto, sans-serif",
  },
});

export default theme;