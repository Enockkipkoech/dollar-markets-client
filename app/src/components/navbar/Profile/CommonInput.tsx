import React from "react";
import { Box, Grid, TextField } from "@mui/material";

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
        <Grid container spacing={2}>
          {fields.map((field, index) => (
            <Grid item xs={12} key={index}>
             <TextField
                fullWidth
                id={`outlined-${field.name}-input`}
                label={field.name.charAt(0).toUpperCase() + field.name.slice(1)}
                type="text"
                name={field.name}
                autoComplete={field.name}
                value={field.value}
                onChange={handleChangeUserInfo}
                variant="outlined"
                sx={{
                  "& .MuiInputBase-input::placeholder": {
                    fontFamily: "DM Sans",
                  },
                  "& .MuiInputBase-input": {
                  fontFamily: "DM Sans",
                  },
                }}
                InputLabelProps={{
                  shrink: true,
                  style: {
                    position: "absolute",
                    top: 0,
                    fontFamily: "DM Sans",
                  },
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default CommonInput;
