import { Box, styled } from '@mui/material'
export const WestContainer = styled(Box)(() => ({
  position: "relative",
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  gap: "12px",
  backgroundColor: "#131316",
}))
export const CardContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-start',
  background: '#18181C',
  gap:"7px",
  padding: '7px',
  borderRadius: '15px',
  ".title":{
    color: '#FFFFFF',
    fontSize: '16px',
    fontWeight: 600,
    textAlign: 'center',
  },
  ".content":{
    color: '#575B66',
    fontSize: '10px',
    fontWeight: 400,
    
  }
}))

export const CardBox = styled(Box)(() => ({
  minWidth: '53px',
  height: '53px',
  borderRadius: '10px',
  background: '#212227',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '23px',
  color: '#FFFFFF',
  fontWeight: 700,
  fontFamily:"DM Sans",
}))
