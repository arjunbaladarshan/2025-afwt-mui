import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import {
  Box,
  Button,
  colors,
  createTheme,
  Slider,
  ThemeProvider,
} from "@mui/material";
import SliderFacultyDemo from "./components_demo/SliderFacultyDemo";
import SliderFacultyWithLayout from "./layout_demo/SliderFacultyWithLayout";

function App() {
  const theme = createTheme({
    palette: {
      primary: colors.orange,
    },
  });

  return (
    <>
      <ThemeProvider theme={theme}>
        {/* SLider demo */}
        {/* <SliderFacultyDemo /> */}

        {/* Slider demo with layout */}
        {/* <SliderFacultyWithLayout /> */}

        <Box sx={{ color: "primary.dark" }}>Hello world</Box>
        <Box sx={{ color: "primary.dark" }}>Hello world</Box>
        <Box sx={{ color: "primary.dark" }}>Hello world</Box>
        <Box sx={{ color: "primary.dark" }}>Hello world</Box>
        <Box sx={{ color: "primary.dark" }}>Hello world</Box>
      </ThemeProvider>
    </>
  );
}

export default App;
