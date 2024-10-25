import React from "react";
import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  SxProps,
  Theme,
  SelectProps,
  MenuProps,
} from "@mui/material";

interface Method {
  value: string;
  label: string;
}

interface MethodInputProps {
  method: string;
  methods: Method[];
  onMethodChange: (method: string) => void;
  error?: boolean;
  sx?: SxProps<Theme>;
  selectStyle?: SxProps<Theme>;
  selectedItemStyle?: SxProps<Theme>;
  menuProps?: MenuProps;
  disabled?: boolean;
  value?: string;
}

const MethodInput: React.FC<MethodInputProps> = ({
  method,
  methods,
  onMethodChange,
  error = false,
  sx = {},
  selectStyle = {},
  selectedItemStyle = {},
  menuProps = {},
}) => {
  return (
    <Box sx={{ width: "100%", ...sx }}>
      <Typography
        variant="body2"
        sx={{
          fontFamily: "DM Sans",
          fontWeight: 400,
          color: "#575B66",
          marginBottom: "8px",
        }}
      >
        Select Method
      </Typography>
      <FormControl fullWidth error={error}>
        <Select
          value={method}
          onChange={(e) => onMethodChange(e.target.value as string)}
          sx={{
            borderRadius: "3px",
            backgroundColor: "#1E1E24",
            "& .MuiInputBase-root": {
              color: "#FFFFFF",
              fontFamily: "DM Sans",
            },
            "& .MuiInputBase-input::placeholder": {
              color: "#575B66",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&:hover .MuiOutlinedInput-notchedOutline": {
              border: "none",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "1px solid #D6FC3E",
            },
            ...sx,
          }}
          MenuProps={{
            PaperProps: {
              style: {
                maxHeight: 200,
                width: "auto",
              },
            },
            MenuListProps: {
              sx: {
                "& .MuiMenuItem-root": {
                  fontFamily: "DM Sans",
                  color: "#FFFFFF",
                },
              },
            },
            ...menuProps, 
          }}
          renderValue={(selected) => {
            const selectedMethod = methods.find(
              (method) => method.value === selected
            );
            return (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  ...selectedItemStyle, 
                }}
              >
                {selectedMethod ? (
                  <>
                    <Typography
                      variant="body2"
                      sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                    >
                      {selectedMethod.label}
                    </Typography>
                  </>
                ) : (
                  <Typography
                    variant="body2"
                    sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                  >
                    Select Method
                  </Typography>
                )}
              </Box>
            );
          }}
        >
          {methods.map((methodItem) => (
            <MenuItem key={methodItem.value} value={methodItem.value}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                >
                  {methodItem.label}
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default MethodInput;
