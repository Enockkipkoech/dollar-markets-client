import { CountryBtn, FlexRow, TableWrapper } from "@/styles/landing-styles";
import React, { useState } from "react";
import Box from "@mui/material/Box";

type CountryData = {
  id: number;
  name: string;
  title: string;
}[];
export default function MarketAggregator() {
  const [activeTab, setActiveTab] = useState<string>("kenya");

  const Data: CountryData = [
    {
      id: 1,
      name: "kenya",
      title: "Kenya"
    },
    {
      id: 2,
      name: "uganda",
      title: "Uganda"
    },
    {
      id: 3,
      name: "rwanda",
      title: "Rwanda"
    }
  ];
  return (
    <TableWrapper>
      <FlexRow style={{ width: "100%" }}>
        <Box
          sx={{
            width: "201px",
            display: "flex",
            alignItems: "center",
            gap: "5px"
          }}
        >
          {Data.map((item) => (
            <CountryBtn
              key={item.id}
              className={activeTab === item.name ? "active" : ""}
              onClick={() => setActiveTab(item.name)}
            >
              <img
                src="/landing/kenya.svg"
                alt="country"
                style={{ width: "10px", height: "10px" }}
              />{" "}
              {item.title}
            </CountryBtn>
          ))}
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            fontSize: "11px",
            fontWeight: "500",
            color: "#6C6C6C",
            padding: "0 4px"
          }}
        >
          Bank{" "}
          <img
            src="/landing/drop.svg"
            alt="drop"
            style={{ width: "10px", height: "6px" }}
          />
        </Box>
      </FlexRow>
      <Box>
        {activeTab === "kenya" && (
          <>
            <Box>hello</Box>
          </>
        )}
        {activeTab === "uganda" && (
          <>
            <Box>Yes there</Box>
          </>
        )}
        {activeTab === "rwanda" && <></>}
      </Box>
    </TableWrapper>
  );
}
