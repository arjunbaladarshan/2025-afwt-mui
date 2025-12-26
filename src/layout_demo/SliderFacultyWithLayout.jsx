import { ZoomIn } from "@mui/icons-material";
import { Avatar, Box, Grid, Slider, Stack, Zoom } from "@mui/material";
import React, { useEffect, useState } from "react";

function SliderFacultyWithLayout() {
  const [data, setData] = useState([]);
  const [displayCount, setDisplayCount] = useState(10);

  useEffect(() => {
    fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Box>
            <Slider min={1} max={50} onChange={(e, v) => setDisplayCount(v)} />
          </Box>
        </Grid>
        <Grid size={12}>
          <Box>
            <Grid container>
              {data.slice(0, displayCount).map((fac) => (
                <Zoom timeout={1000} in={true}>
                  <Grid size={3}>
                    <Stack gap={2} direction="row" alignItems="center">
                      <Avatar alt={fac.facultyName} src={fac.facultyImage} />
                      <h1>{fac.facultyName}</h1>
                    </Stack>
                  </Grid>
                </Zoom>
              ))}
            </Grid>
          </Box>
        </Grid>
      </Grid>
    </>
  );
}

export default SliderFacultyWithLayout;
