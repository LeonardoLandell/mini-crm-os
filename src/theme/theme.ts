"use client";

import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "dark",

    background: {
      default: "#050816",
      paper: "#0b1020",
    },

    primary: {
      main: "#6d5dfc",
    },

    secondary: {
      main: "#22c55e",
    },

    text: {
      primary: "#f8fafc",
      secondary: "#94a3b8",
    },
  },

  shape: {
    borderRadius: 18,
  },

  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 700,
    },

    h6: {
      fontWeight: 600,
    },
  },
});
