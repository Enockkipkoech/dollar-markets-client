import React, { useState } from 'react';
import {
  Box,
  Button,
  ClickAwayListener,
  Typography,
  useTheme,
} from '@mui/material';
import Image from 'next/image';
import ShareModal from './shareModal';

interface MoneyPushedModalProps {
  isOpen: boolean;
  onClose: () => void;
  pushNumber: string;
  shareableLink: string;
}

const MoneyPushedModal: React.FC<MoneyPushedModalProps> = ({
  isOpen,
  onClose,
  pushNumber,
  shareableLink,
}) => {
  const theme = useTheme();
  const [showShareModal, setShowShareModal] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const handleShareClick = () => {
    setShowShareModal(true);
  };

  if (!isOpen) return null;

  return (
    <>
      {!showShareModal ? (
        <ClickAwayListener onClickAway={onClose}>
          <Box
            sx={{
              position: 'fixed',
              background: '#18181C',
              borderRadius: '16px',
              bottom: '16px',
              zIndex: 1000,
              left: '50%',
              top: '200px',
              transform: 'translateX(-50%)',
              width: '90%',
              maxWidth: '395px',
              height: '600px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.25)',
              padding: '24px',
              justifyContent: 'center',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <Box
                sx={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#4CAF50',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Image src="/st.svg" width={64} height={64} alt="Success" />
              </Box>
            </Box>
            
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'DM Sans',
                fontWeight: 600,
                color: '#FFFFFF',
                textAlign: 'center',
                mb: 1,
              }}
            >
              Success!
            </Typography>
            
            <Typography
              variant="body2"
              sx={{
                fontFamily: 'DM Sans',
                fontWeight: 400,
                color: '#9E9E9E',
                textAlign: 'center',
                mb: 2,
              }}
            >
              Your Money has been pushed
            </Typography>
            
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'DM Sans',
                  fontWeight: 400,
                  color: '#9E9E9E',
                  mb: 1,
                }}
              >
                Push Number
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#272727',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'DM Sans',
                    color: '#FFFFFF',
                    fontWeight: 400,
                  }}
                >
                  {pushNumber}
                </Typography>
                <Button onClick={() => handleCopy(pushNumber)} sx={{ minWidth: 'auto', p: 0 }}>
                  <Image width={20} height={20} src="/GC.svg" alt="Copy" />
                </Button>
              </Box>
            </Box>
            
            <Box sx={{ mb: 3 }}>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: 'DM Sans',
                  fontWeight: 400,
                  color: '#9E9E9E',
                  mb: 1,
                }}
              >
                Shareable link
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: '#272727',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: 'DM Sans',
                    color: '#FFFFFF',
                    fontWeight: 400,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                    maxWidth: '80%',
                  }}
                >
                  {shareableLink}
                </Typography>
                <Button onClick={() => handleCopy(shareableLink)} sx={{ minWidth: 'auto', p: 0 }}>
                  <Image width={20} height={20} src="/GC.svg" alt="Copy" />
                </Button>
              </Box>
            </Box>

            <Button
              variant="contained"
              onClick={handleShareClick}
              sx={{
                fontFamily: 'DM Sans',
                fontWeight: 600,
                fontSize: '16px',
                textTransform: 'none',
                width: '100%',
                borderRadius: '8px',
                background: '#D6FC3E',
                color: '#000000',
                '&:hover': {
                  background: '#C1E636',
                },
                py: 1.5,
              }}
            >
              Share Link
            </Button>
          </Box>
        </ClickAwayListener>
      ) : (
        <ShareModal
          isOpen={showShareModal}
          onClose={() => {
            setShowShareModal(false);
            onClose();
          }}
          shareableLink={shareableLink}
        />
      )}
    </>
  );
};

export default MoneyPushedModal;