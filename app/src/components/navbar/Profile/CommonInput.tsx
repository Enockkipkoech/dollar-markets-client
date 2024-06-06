import React from "react";
import { Box, TextField } from "@mui/material";

type Field = {
  name: string;
  value: string;
};

type Props = {
  fields: Field[];
  handleChangeUserInfo: (e) => void;
};

const CommonInput = ({ fields, handleChangeUserInfo }: Props) => {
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
            name={field.name}
            autoComplete={field.name}
            value={field.value}
            onChange={handleChangeUserInfo}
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
