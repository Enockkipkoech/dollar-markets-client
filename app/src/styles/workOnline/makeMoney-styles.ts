import { Box, BoxProps, styled } from '@mui/material'
import { ButtonHTMLAttributes } from 'react'
import { text } from 'stream/consumers'

interface TabButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean
}

export const MakeMoneyContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '15px',
  width: '100%',
  height: 'auto',
  fontFamily: 'DM Sans',
  background: '#131316',
  padding: '5px 10px',
  '.heading': {
    width: '100%',
    textAlign: 'start',
    fontSize: '16px',
    fontWeight: '400',
    color: '#FFFFFF',
  },
}))

export const MoneyTabContainer = styled(Box)(() => ({
  width: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "start",
  background:"#18181C", 
  gap: "15px",
  overflowX: "scroll",
  padding: "1%",
  "&::-webkit-scrollbar": {
    display: "none",
  },
}))

export const MoneyTabButton = styled('button', {
  shouldForwardProp: (prop) => prop !== 'active',
})<TabButtonProps>(({ active }) => ({
  fontFamily: 'Montserrat',
  fontSize: '12px',
  fontWeight: 600,
  marginRight: '12px',
  textTransform: 'none',
  padding: '12px 18px',
  border: 'none',
  borderRadius: '5px',
  cursor: 'pointer',
  backgroundColor: active ? '#26262C' : '#18181C',
  color: active ? '#FFFFFF' : '#FFFFFF',
  width: 'auto',
  whiteSpace: 'nowrap',
}))

export const MakeMoneyContent = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: '#18181C',
  borderRadius: '10px',
  padding: '12px',
  '.contentxt': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#575B66',
  },
  '.moretext': {
    // width:"69px",
    marginLeft:"3px",
    display:"flex",
    minWidth:"65px",
    fontSize: '11px',
    fontWeight: '400',
    color: '#D6FC3E',
    cursor: 'pointer',
    
  },
}))

export const BootcampContainer = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '15px',
  width: '100%',
  height: 'auto',
  fontFamily: 'DM Sans',
  background: '#18181C',
  padding: '5px 10px',
  '.heading': {
    width: '100%',
    textAlign: 'start',
    fontSize: '18px',
    fontWeight: '400',
    color: '#FFFFFF',
  },
}))

export const BootcampWrapper = styled(Box)(() => ({
  display: 'flex',
  // background: '#18181C',
  width: '100%',
  height: '100%',
  fontFamily: 'Montserrat',
  // padding: '5px 10px',
}))

export const BootcampCard = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  borderRadius: '10px',
  background: '#18181C',
  gap: '18px',
  padding: '12px 14px 12px 17px',
  '.seemore': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#5474FD',
    cursor: 'pointer',
    textAlign: 'end',
    marginTop: '10px',
  },
}))

export const BootcampTitle = styled(Box)(() => ({
  color: '#FFFFFF',
  fontWeight: 700,
  fontSize: '14px',
}))

export const BootcampCategory = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
}))

export const CampCategoryTitle = styled(Box)(() => ({
  display: 'flex',
  fontSize: '12px',
  fontWeight: 400,
  gap: '10px',
  span: {
    color: '#575B66',
  },
}))

export const CampCategoryText = styled(Box)(() => ({
  fontSize: '14px',
  fontWeight: 600,
  color: '#FFFFFF',
}))

export const MentorshipCard = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  background: '#18181C',
  minWidth: '200px',
  height: '240px',
  gap: '10px',
  borderRadius: '5px',
}))

interface ImgContainerProps extends BoxProps {
  bgImage?: string
}
export const ImgContainer = styled(Box)<ImgContainerProps>(({ bgImage }) => ({
  display: 'flex',
  gap: '20px',
  backgroundImage: `url(${bgImage || '/default.png'})`, // Use the prop or a default value
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  width: '100%',
  height: '126px',
}))

export const MentorshipContent = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '10px',
  padding: '12px 16px 0px 16px',
  fontFamily: 'DM Sans',
  '.ngenitext': {
       fontSize: '12px',
    fontWeight: '400',
    color: '#8E8E92',
  },
  '.contenttext': {
    width:"168px",
    fontSize: '16px',
    fontWeight: '600',
    color: '#FFFFFF',
  },
}))
