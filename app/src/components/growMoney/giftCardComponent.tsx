import React, { useState } from "react";
import {
  CompBtn,
  CompeCard,
  CompSub,
  CompTitle,
} from "@/styles/sapp-styles/miniApp-styles";
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  IconButton,
  Skeleton,
  Tooltip,
  Typography,
} from "@mui/material";
import Image from "next/image";
import { useRouter } from "next/router";
import { GET_CURRENT_USER_QUERY } from "@/queries/auth";
import { useMutation, useQuery } from "@apollo/client";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import toast from "react-hot-toast";
import { REFERRAL_LINK } from "@/queries/referral";

interface GiftCardProps {
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl: string;
  imageAlt: string;
  timerDuration?: number;
}

const GiftCard: React.FC<GiftCardProps> = ({
  title,
  subtitle,
  buttonText,
  imageUrl,
  imageAlt,
  timerDuration,
}) => {
  const router = useRouter();
  const [inviteLink, setInviteLink] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLinkVisible, setIsLinkVisible] = useState(false); // New state for link visibility
  const [timer, setTimer] = useState<number | null>(null);

  const { loading: currentUserLoading, data: currentUserData } = useQuery(
    GET_CURRENT_USER_QUERY
  );

  const [referralLink, { loading: referralLinkLoading }] =
    useMutation(REFERRAL_LINK);

  console.log("referralLink", referralLink);

  const handleInviteClick = async () => {
    if (currentUserData?.currentUser?.id) {
      try {
        const userId = currentUserData.currentUser.id;

        const { data } = await referralLink({
          variables: {
            data: {
              link: null,
              userId: userId,
            },
          },
        });

        if (data?.createReferral?.link) {
          setInviteLink(data.createReferral.link);
          setIsModalOpen(true);

          if (timer) clearTimeout(timer);
          const newTimer = window.setTimeout(
            () => setIsLinkVisible(true),
            timerDuration
          );
          setTimer(newTimer);
        } else {
          console.error("Referral link generation failed");
        }
      } catch (error) {
        console.error("Error generating referral link:", error);
      }
    } else {
      console.error("User ID not found");
    }
  };

  const handleCopyClick = () => {
    if (inviteLink) {
      navigator.clipboard.writeText(inviteLink);
      toast.success("Link Copied");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsLinkVisible(false);
    if (timer) clearTimeout(timer);
  };

  const truncateLink = (link: string, maxLength: number) => {
    if (link.length > maxLength) {
      return `${link.substring(0, maxLength)}...`;
    }
    return link;
  };

  return (
    <Box>
      <Box
        sx={{
          filter: isModalOpen ? "blur(5px)" : "none",
          transition: "filter 0.3s ease",
        }}
      >
        <CompeCard sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-evenly",
              flexDirection: "column",
              gap: "1rem",
              padding: "1rem 5px",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-evenly",
                flexDirection: "column",
                gap: "5px",
              }}
            >
              <CompTitle>{title}</CompTitle>
              <CompSub>{subtitle}</CompSub>
            </Box>
            <CompBtn onClick={handleInviteClick}>{buttonText}</CompBtn>
          </Box>
          <Box sx={{ paddingRight: "1rem" }}>
            <Image src={imageUrl} height={100} width={110} alt={imageAlt} />
          </Box>
        </CompeCard>
      </Box>

      <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}
        fullWidth
        maxWidth="xl"
        PaperProps={{
          sx: {
            width: "100%",
            margin: 2,
            borderRadius: 2,
          },
        }}
      >
        <DialogContent
          sx={{
            background: "#18181C",
            padding: "2rem",
          }}
        >
          <Typography
            sx={{
              color: "#fff",
              fontFamily: "DM Sans",
              fontSize: "15px",
              fontWeight: "400",
            }}
          >
            Copy the link and share to invite
          </Typography>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              mt: 2,
              p: 1,
              borderRadius: "14px",
              color: "#000",
              background: "#1C1C21",
              justifyContent: "space-between",
            }}
          >
            {currentUserLoading || referralLinkLoading || !isLinkVisible ? (
              <Box>
                <Skeleton variant="text" width="80%" />
              </Box>
            ) : (
              <Typography
                variant="body2"
                sx={{ mr: 1, fontFamily: "DM Sans", color: "#575B66" }}
              >
                {truncateLink(inviteLink || "", 30)}
              </Typography>
            )}
            <Tooltip title="Copy to clipboard">
              <IconButton onClick={handleCopyClick}>
                <ContentCopyIcon sx={{ color: "#22AB94" }} />
              </IconButton>
            </Tooltip>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default GiftCard;
