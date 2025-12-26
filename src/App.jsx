import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Button, Slider } from "@mui/material";
import SliderFacultyDemo from "./components_demo/SliderFacultyDemo";
import SliderFacultyWithLayout from "./layout_demo/SliderFacultyWithLayout";

function App() {
  return (
    <>
      {/* SLider demo */}
      {/* <SliderFacultyDemo /> */}

      {/* Slider demo with layout */}
      <SliderFacultyWithLayout />
    </>
  );
}

export default App;
