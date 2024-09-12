import { Box, TextField, Typography, SxProps, Theme } from "@mui/material";
import React from "react";

interface TextInputProps {
  label: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string; 
  error?: boolean; 
  sx?: SxProps<Theme>; 
}

const FormTextInput: React.FC<TextInputProps> = ({
  label,
  value,
  onChange,
  placeholder = "", 
  error = false, 
  sx = {},
}) => {
  return (
    <Box sx={{ width: "100%", ...sx }}> 
      <Typography
        sx={{
          fontFamily: "DM Sans",
          fontWeight: 400,
          color: "#575B66",
          marginBottom: "8px",
        }}
      >
        {label}
      </Typography>

      <TextField
        fullWidth
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        error={error}
        sx={{
          backgroundColor: "#1E1E24", 
          borderRadius: "3px",
          "& .MuiInputBase-root": {
            color: "#FFFFFF",
            fontFamily: "DM Sans",
          },
          "& .MuiInputBase-input::placeholder": {
            color: "#575B66",
          },
          "& .MuiOutlinedInput-root": {
            "& fieldset": {
              borderColor: error ? "#ff0000" : "#575B66", 
              border: "none",
            },
            "&:hover fieldset": {
              borderColor: error ? "#ff0000" : "#888888", 
            },
            "&.Mui-focused fieldset": {
                border: "1px solid #D6FC3E",
            },
          },
          ...sx, 
        }}
      />
    </Box>
  );
};

export default FormTextInput;
