import React from "react";
import Image from "next/image";
import { CardWhiteTypo } from "@/styles/Typos";
import { Box } from "@mui/material";

const CommonCard = () => {
  return (
    <Box sx={{ background: "#0063F5", borderRadius: "12px", p: "5%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mt: "4%",
        }}
      >
        <Box
          sx={{
            color: "#FFFFFF",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              alignItems: "start",
              justifyContent: "space-between",
            }}
          >
            {/* <Box> */}
              {/* <FormControl sx={{ m: 1, minWidth: 70 }} size="small">
              <InputLabel id="demo-select-small-label">Age</InputLabel>
              <Select
                labelId="demo-select-small-label"
                id="demo-select-small"
                // value={age}
                label="Age"
                // onChange={handleChange}
              >
                <MenuItem value="">
                  <em>None</em>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl> */}
              {/* Select */}
            {/* </Box> */}
             {/* <FormControl sx={{ m: 1 }} variant="standard">
        <Select
          labelId="demo-customized-select-label"
          id="demo-customized-select"
          value={age}
          onChange={handleChange}
          input={<BootstrapInput />}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          <MenuItem value={10}>Ten</MenuItem>
          <MenuItem value={20}>Twenty</MenuItem>
          <MenuItem value={30}>Thirty</MenuItem>
        </Select> */}
            <CardWhiteTypo style={{ fontSize: "20px", fontFamily: "Inter" }}>
              Ksh. 131.55
            </CardWhiteTypo>
          </Box>
        </Box>
        <Box>
          <Image
            src="/landing/graph.svg"
            alt="landing graph"
            width={150}
            height={50}
          />
        </Box>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: "2px" }}>
        <Box
          sx={{
            color: "#FFFFFF",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
          }}
        >
          -1.48
        </Box>
        <Box
          sx={{
            height: "19px",
            width: "130px",
            color: "#FFFFFF",
            borderRadius: "4px",
            fontFamily: "Inter",
            fontSize: "9px",
            fontWeight: "400",
            background: "skyblue",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          $1.000 = +01565BTC
        </Box>
      </Box>
    </Box>
  );
};

export default CommonCard;
