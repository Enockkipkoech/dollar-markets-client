import React, { useState } from "react";
import {
  SquadTitle,
  SquadsContainer,
  StateCard,
  StateCardHeader,
  TraderCards,
} from "@/styles/sapp-styles/traderHeader-styles";
import Image from "next/image";
import { Box, Typography } from "@mui/material";
import { CiHeart, CiShare2 } from "react-icons/ci";
import { LuMessageCircle } from "react-icons/lu";
import { useRouter } from "next/navigation";

const TraderNews = () => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(23);
  const [showMessageInput, setShowMessageInput] = useState(false);

  const router = useRouter();

  const handleLikeClick = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const handleMessageClick = () => {
    setShowMessageInput(!showMessageInput);
  };

  const handleShareClick = () => {
    // Placeholder for share functionality
    alert("Share functionality to be implemented");
  };
  return (
    <SquadsContainer>
      <SquadTitle>For You</SquadTitle>
      <TraderCards>
        <StateCard>
          <StateCardHeader>
            <Box
              sx={{ display: "flex", gap: "15px" }}
              onClick={() => router.push("/copytrading/profile")}
            >
              <div
                style={{
                  borderRadius: "50%",
                  overflow: "hidden",
                  width: 50,
                  height: 50,
                }}
              >
                <Image src="/traderProfile.jpg" height={50} width={50} alt="" />
              </div>
              <Box sx={{ display: "flex", flexDirection: "column" }}>
                <Box sx={{ display: "flex", gap: "5px", alignItems: "center" }}>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "15px",
                      fontFamily: "Montserrat",
                    }}
                  >
                    Lil Madiba
                  </Typography>
                  <Image src="/Verify.svg" height={15} width={15} alt="" />
                  <span
                    style={{
                      color: "#575B66",
                      fontWeight: 400,
                      fontFamily: "Montserrat",
                      fontSize: "12px",
                    }}
                  >
                    &#xb7;&#xa0;23h
                  </span>
                </Box>
                <Typography
                  sx={{
                    color: "#575B66",
                    fontWeight: 500,
                    fontFamily: "Montserrat",
                    fontSize: "12px",
                  }}
                >
                  @antonio
                </Typography>
              </Box>
            </Box>
            <Box
              sx={{
                border: "1px solid white",
                borderRadius: "8px",
                padding: "5px 15px",
                display: "flex",
                alignItems: "center",
                fontSize: "12px",
              }}
            >
              Follow +
            </Box>
          </StateCardHeader>
          <Box
            sx={{
              width: "100%",
              maxWidth: "100vw",
              position: "relative",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                paddingBottom: "36.25%",
              }}
            >
              <Image
                src="/EthPic.jpg"
                alt=""
                layout="fill"
                objectFit="cover"
                style={{ borderRadius: "10px" }}
              />
            </Box>
          </Box>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "15px" }}>
            <Box sx={{ fontWeight: 400, fontSize: "12px" }}>
              By the look of things, #Bitcoin may regain its ATH early July
              before breaking it. Fingers crossed
            </Box>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Box sx={{}}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "5px",
                    fontFamily: "Montserrat",
                    fontSize: "20px",
                  }}
                >
                  <Box
                    onClick={handleLikeClick}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      color: liked ? "red" : "white",
                      cursor: "pointer",
                    }}
                  >
                    <CiHeart />{" "}
                    <span
                      style={{
                        color: "white",
                        fontSize: "10px",
                        paddingLeft: "2px",
                      }}
                    >
                      12
                    </span>
                  </Box>
                  <Box
                    onClick={handleMessageClick}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      cursor: "pointer",
                      color: "white",
                    }}
                  >
                    <LuMessageCircle />{" "}
                    <span
                      style={{
                        color: "white",
                        fontSize: "10px",
                        paddingLeft: "2px",
                      }}
                    >
                      12
                    </span>
                  </Box>
                  <Box
                    onClick={handleShareClick}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      cursor: "pointer",
                      color: "white",
                    }}
                  >
                    <CiShare2 />{" "}
                    <span
                      style={{
                        color: "white",
                        fontSize: "10px",
                        paddingLeft: "2px",
                      }}
                    >
                      32
                    </span>
                  </Box>
                </Box>
              </Box>
              <Box>
                <Image src="/Notify.svg" height={20} width={20} alt="" />
              </Box>
            </Box>
          </Box>
        </StateCard>
      </TraderCards>
    </SquadsContainer>
  );
};

export default TraderNews;
