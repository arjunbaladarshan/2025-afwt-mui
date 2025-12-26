import { Slider } from "@mui/material";
import React, { useEffect, useState } from "react";

function SliderFacultyDemo() {
  const [data, setData] = useState([]);
  const [displayCount, setDisplayCount] = useState(10);

  useEffect(() => {
    fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);
  return (
    <div>
      <Slider
        min={1}
        max={50}
        defaultValue={displayCount}
        onChange={(e, v) => {
          setDisplayCount(v);
        }}
        aria-label="Volume"
      />
      <table border={1}>
        {data.slice(0, displayCount).map((fac) => (
          <tr>
            <td>{fac.id}</td>
            <td>{fac.facultyName}</td>
            <td>{fac.facultyCode}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default SliderFacultyDemo;
