import React from "react";
import HeadMetaData from "../headMetadata";
import { BottomNavbar } from "../navbar";
import { MainWrapper } from "@/styles/common-styles";
import { Box, Button, Container, FormControl, Input, InputLabel, MenuItem, Select } from "@mui/material";
import TopNavbar from "../navbar/topNavbar";
import router, { useRouter } from "next/router";
import { NavContainer, NavWrapper } from "@/styles/navbar-styles/topbar-styles";
import Image from "next/image";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import { BlueButton } from "@/styles/Buttons";
import { CustomTextField } from "../textFields/textFields";

interface DefaultLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

const ListContentLayout: React.FC<DefaultLayoutProps> = ({
  children,
  pageTitle,
}) => {
  const { pathname } = useRouter();
  const isIndex = pathname === "/";
  const EditorNavbar = () => {
    return (
      <>
        <NavContainer>
          <NavWrapper sx={{ background: "#ffff" }}>
            <img
              src="/Logo.svg"
              alt="logo"
              className="logo"
              onClick={() => router.push("/")}
            />
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "20px",
              }}
            >
              <NotificationsNoneIcon />
            </Box>
          </NavWrapper>
        </NavContainer>
      </>
    );
  };
  const EditorSubNav = () => {
    const [age, setAge] = React.useState('');

    const handleChange = (event: any) => {
      setAge(event.target.value as string);
    };
    return (
      <>
      <Box sx={{width:"95%", margin:"auto"}}>

      <CustomTextField sx={{width:"100%", margin:"auto", boxShadow:"rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px"}} placeholder="Search Posts"/>
      </Box>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems:"center", mb:3 }}>
          <Box sx={{ minWidth: 120,ml:2, ".MuiSelect-select":{height:"36px"} }}>
            <FormControl fullWidth sx={{height:"36px"}}>
              <InputLabel id="demo-simple-select-label">Age</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={age}
                label="Age"
                onChange={handleChange}
              >
                <MenuItem value={10}  sx={{height:"36px"}}>Ten</MenuItem>
                <MenuItem value={20}  sx={{height:"36px"}}>Twenty</MenuItem>
                <MenuItem value={30}  sx={{height:"36px"}}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <BlueButton
              sx={{
                marginRight: "10px",
                padding: "5px",
                width: "60px",
                height: "46px",
                borderRadius: "4px",
                fontSize: "11px",
              }}
            >
              Pubish
            </BlueButton>
            <BlueButton
              sx={{
                marginRight: "10px",
                padding: "5px",
                width: "60px",
                height: "46px",
                borderRadius: "4px",
                fontSize: "11px",
                background:"#3C4464"
              }}
            >
              Preview
            </BlueButton>
          </Box>
        </Box>
      </>
    );
  };
  return (
    <>
      <HeadMetaData pageTitle={pageTitle} />
      <EditorNavbar />
      <EditorSubNav />
      <Container maxWidth="xs" sx={{ padding: "0" }}>
        <MainWrapper>{children}</MainWrapper>
      </Container>
      <BottomNavbar />
    </>
  );
};

export default ListContentLayout;
