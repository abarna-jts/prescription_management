import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const medicineOptions = [
  "AMLONG 5MG", "ENALAPRIL 2.5 MG", "GLYNASE 5MG", "METFORMIN 500 MG",
  "DOLO 650", "BRUFEN 400 MG", "ANY OTHER MEDICINE"
];

export default function Sample() {
  const [value, setValue] = useState(null);

  return (
    <Autocomplete
      options={medicineOptions}
      value={value}
      onChange={(event, newValue) => setValue(newValue)}
      renderInput={(params) => (
        <TextField {...params} label="Select Medicine" variant="outlined" />
      )}
    />
  );
}
