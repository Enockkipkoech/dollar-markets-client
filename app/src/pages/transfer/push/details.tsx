import React, { useState } from "react";
import {
  Box,
  Button,
  Grid,
  Typography,
  Tooltip,
  Tab,
  Tabs,
  useTheme,
  ClickAwayListener,
} from "@mui/material";
import Image from "next/image";
import QRCodeComponent from "@/pages/wallet/QRCodeComponent";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useQuery } from "@apollo/client";
import toast from "react-hot-toast";
import DefaultLayout from "@/components/layouts";
import AuthRequireWrapper from "@/components/layouts/AuthRequireWrapper";
import { useRouter, useSearchParams } from "next/navigation";
import { ShareSocial } from "react-share-social";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  EmailIcon,
  EmailShareButton,
  FacebookIcon,
  FacebookShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  TelegramIcon,
  TelegramShareButton,
  TwitterIcon,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";

interface PushPaymentQRProps {
  walletAddress: string;
  onClose: () => void;
  response?: {
    email?: string;
    link: string;
    message: string;
    token?: string;
  };
}

const PushPayDetailsPage = () => {
  const theme = useTheme();
  const [selectedTab, setSelectedTab] = useState(0);
  const [isMoneyPushedModalOpen, setIsMoneyPushedModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(true);
  const router = useRouter();

  const params = useSearchParams();

  const handleCopy = () => {
    navigator.clipboard.writeText(params.get("link")!);
    toast.success("Payment link copied to clipboard successfully!");
  };

  return (
    <DefaultLayout pageTitle="Transfer Push |  Details">
      <AuthRequireWrapper>
        <Box sx={{ width: "100%", height: "100vh" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "1.5rem",
            }}
          >
            <Box
              sx={{
                m: 1,
                display: "flex",
                width: "100%",
                justifyContent: "space-between",
              }}
            >
              <ArrowBackIcon
                sx={{
                  color: theme.palette.secondary.main,
                  cursor: "pointer",
                }}
                onClick={() => router.push("/transfer")}
              />
              <Typography
                variant="subtitle1"
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 400,
                  color: "#FFFFFF",
                }}
              >
                Push Details
              </Typography>
            </Box>
          </Box>
          <Box
            sx={{
              background: theme.palette.background.paper,
              height: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                mb: 3,
                p: 0,
              }}
            >
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 700,
                  fontSize: "28px",
                  lineHeight: "36.46px",
                }}
              >
                Transfer Money,
                <br /> <span style={{ color: "#D6FC3E" }}>Anywhere</span>{" "}
                Anytime{" "}
              </Typography>
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 400,
                  fontSize: "14px",
                }}
              >
                Scan the QR code for payment link
              </Typography>
            </Box>

            <Box sx={{ marginBottom: "32px" }}>
              <Box>
                <QRCodeComponent value={params.get("link")!} />
              </Box>
            </Box>

            <Box>
              <Typography
                sx={{
                  fontFamily: "DM Sans",
                  fontWeight: 400,
                  fontSize: "14px",
                  marginBottom: "16px",
                }}
              >
                OR
              </Typography>
            </Box>
            {/* 
            <Box
              sx={{
                background: theme.palette.cardBg.main,
                padding: "12px 16px",
                borderRadius: "8px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "24px",
              }}
            >
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "DM Sans",
                  color: theme.palette.text.secondary,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  fontWeight: 400,
                  fontSize: "12px",
                }}
              >
                {params.get("link")!.substring(0, 10) +
                  "..." +
                  params.get("link")!.slice(-30)}
              </Typography>
              <Button
                onClick={handleCopy}
                sx={{ minWidth: "auto", padding: 0 }}
              >
                <Image width={20} height={20} src="/GC.svg" alt="Copy" />
              </Button>
            </Box> */}

            <Box
              sx={{
                width: "100%",
                zIndex: 999,
              }}
            >
              <Box
                sx={{
                  background: "#18181C",
                  borderRadius: "10px",
                  height: "238px",
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  padding: "24px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{
                      fontFamily: "DM Sans",
                      fontWeight: 600,
                      color: "#FFFFFF",
                    }}
                  >
                    Share
                  </Typography>
                  <Button sx={{ minWidth: "auto", p: 0, color: "#9E9E9E" }}>
                    <Image
                      width={11.9}
                      height={11.9}
                      src="/close_icon.svg"
                      alt="Close"
                    />
                  </Button>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 3,
                  }}
                >
                  <WhatsappShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <WhatsappIcon size={40} round={true} />
                  </WhatsappShareButton>
                  <FacebookShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <FacebookIcon size={40} round={true} />
                  </FacebookShareButton>

                  <TelegramShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <TelegramIcon size={40} round={true} />
                  </TelegramShareButton>

                  <TwitterShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <TwitterIcon size={40} round={true} />
                  </TwitterShareButton>
                  <LinkedinShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <LinkedinIcon size={40} round={true} />
                  </LinkedinShareButton>
                  <EmailShareButton
                    url={params.get("link")!}
                    style={{
                      minWidth: "auto",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      // backgroundColor: platform.color,
                      padding: 0,
                    }}
                  >
                    <EmailIcon size={40} round={true} />
                  </EmailShareButton>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: "#272727",
                    borderRadius: "8px",
                    padding: "12px",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "DM Sans",
                      color: "#FFFFFF",
                      fontWeight: 400,
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      maxWidth: "80%",
                    }}
                  >
                    {params.get("link")}
                  </Typography>
                  <Button
                    onClick={() => handleCopy()}
                    sx={{ minWidth: "auto", p: 0 }}
                  >
                    <Image width={20} height={20} src="/GC.svg" alt="Copy" />
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </AuthRequireWrapper>
    </DefaultLayout>
  );
};

const shareModal = {
  background: "#1E1E24",
  borderRadius: "3px",
  "& .makeStyles-container-33": {
    borderColor: "#575B66",
  },
};

export default PushPayDetailsPage;
