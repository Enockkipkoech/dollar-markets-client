import React from "react";
import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem,
  SxProps,
  Theme,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

interface Token {
  address: string;
  symbol: string;
}

interface TokenSelectInputProps {
  token: string;
  tokens: Token[];
  onTokenChange: (token: string) => void;
  error?: boolean;
  sx?: SxProps<Theme>;
  disabled?: boolean;
}

const TokenSelectInput: React.FC<TokenSelectInputProps> = ({
  token,
  tokens,
  onTokenChange,
  error = false,
  sx = {},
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
        Select Token
      </Typography>
      <FormControl fullWidth error={error}>
        <Select
          value={token || (tokens.length > 0 ? tokens[0].address : "")}
          onChange={(e) => {
            const selectedToken = e.target.value as string;
            onTokenChange(selectedToken);
          }}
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
          displayEmpty
          IconComponent={KeyboardArrowDownIcon}
          renderValue={(value) => {
            const selectedToken = tokens.find(
              (crypto) => crypto.address === value
            );
            const tokenImage = selectedToken
              ? `/currency/${selectedToken.symbol}.svg`
              : "";

            return (
              <Box
                sx={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {tokenImage && (
                  <img
                    src={tokenImage}
                    alt={value}
                    style={{
                      width: "20px",
                      height: "20px",
                      position: "absolute",
                      right: "5px",
                    }}
                  />
                )}
                <Typography
                  variant="body2"
                  sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                >
                  {selectedToken?.symbol || "Select Token"}
                </Typography>
              </Box>
            );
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
          }}
        >
          {tokens.map((crypto) => (
            <MenuItem key={crypto.symbol} value={crypto.address}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <img
                  src={`/currency/${crypto.symbol}.svg`}
                  alt={crypto.symbol}
                  style={{ width: "20px", height: "20px" }}
                />
                <Typography
                  variant="body2"
                  sx={{ fontFamily: "DM Sans", color: "#FFFFFF" }}
                >
                  {crypto.symbol}
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};

export default TokenSelectInput;
