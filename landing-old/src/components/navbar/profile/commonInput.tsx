import React from "react";
import { Box, TextField } from "@mui/material";

type Field = {
  name: string;
  value: string;
};

type Props = {
  fields: Field[];
};

const CommonInput = ({ fields }: Props) => {
  return (
    <Box>
      <Box
        component="form"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          padding: "5%",
        }}
        noValidate
        autoComplete="off"
      >
        {fields.map((field, index) => (
          <TextField
            key={index}
            id={`outlined-${field.name}-input`}
            label={field.name.charAt(0).toUpperCase() + field.name.slice(1)}
            type="text"
            autoComplete={field.name}
            defaultValue={field.value}
            sx={{
              width: "100%",
              mt: 2,
              borderRadius: "10px",
              "& .MuiInputBase-input::placeholder": {
                fontFamily: "Inter", 
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default CommonInput;
