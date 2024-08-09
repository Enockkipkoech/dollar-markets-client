import React from 'react';
import { Box, Typography, Button, ClickAwayListener } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router'; 

const socialMedia = [
  {
    name: 'WhatsApp',
    src: '/whatsapp_icon.svg',
    color: '#25D366',
    url: (link: string) => `https://wa.me/?text=${encodeURIComponent(link)}`,
  },
  {
    name: 'Instagram',
    src: '/instagram_icon.svg',
    color: '#E1306C',
    url: (link: string) => `https://www.instagram.com/`, 
  },
  {
    name: 'Twitter',
    src: '/twitter_icon.svg',
    color: '#000000',
    url: (link: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(link)}`,
  },
  {
    name: 'Telegram',
    src: '/telegram_icon.svg',
    color: '#0088cc',
    url: (link: string) => `https://t.me/share/url?url=${encodeURIComponent(link)}`,
  },
  {
    name: 'Facebook',
    src: '/facebook_icon.svg',
    color: '#1877F2',
    url: (link: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(link)}`,
  },
  {
    name: 'Gmail',
    src: '/gmail_icon.svg',
    color: '#D44638',
    url: (link: string) => `mailto:?subject=Check%20this%20out&body=${encodeURIComponent(link)}`,
  },
  {
    name: 'Reddit',
    src: '/reddit_icon.svg',
    color: '#FF4500',
    url: (link: string) => `https://www.reddit.com/submit?url=${encodeURIComponent(link)}`,
  },
];

interface ShareModalProps {
    isOpen: boolean;
    onClose: () => void;
    shareableLink: string;
  }
  
  const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, shareableLink }) => {
    const router = useRouter(); 
  
    const handleCopy = (text: string) => {
      navigator.clipboard.writeText(text);
    };
  
    const handleClose = () => {
      onClose();
      router.push("/"); 
    };
  
    if (!isOpen) return null;
  
    return (
      <ClickAwayListener onClickAway={handleClose}>
        <Box
          sx={{
            position: 'fixed',
            background: '#18181C',
            borderRadius: '16px',
            bottom: '16px',
            zIndex: 1000,
            left: '50%',
            top: '40%',
            height: '238px',
            transform: 'translateX(-50%)',
            width: '90%',
            maxWidth: '395px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.25)',
            padding: '24px',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography
              variant="h6"
              sx={{
                fontFamily: 'DM Sans',
                fontWeight: 600,
                color: '#FFFFFF',
              }}
            >
              Share
            </Typography>
            <Button onClick={handleClose} sx={{ minWidth: 'auto', p: 0, color: '#9E9E9E' }}>
              <Image width={11.9} height={11.9} src="/close_icon.svg" alt="Close" />
            </Button>
          </Box>
  
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            {socialMedia.map((platform) => (
              <Link
                key={platform.name}
                href={platform.url(shareableLink)}
                passHref
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  sx={{
                    minWidth: 'auto',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: platform.color,
                    p: 0,
                    '&:hover': {
                      backgroundColor: platform.color,
                      opacity: 0.8,
                    },
                  }}
                >
                  <Image width={24} height={24} src={platform.src} alt={platform.name} />
                </Button>
              </Link>
            ))}
          </Box>
  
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
      </ClickAwayListener>
    );
  };
  
  export default ShareModal;
