import { Box, styled } from '@mui/material'
import { ButtonHTMLAttributes } from 'react'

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
    fontSize: '18px',
    fontWeight: '400',
    color: '#FFFFFF',
  },
}))

export const MoneyTabContainer = styled(Box)(() => ({
  display: 'flex',
  padding: '1rem 0',
  overflow: 'auto',
  background:"#18181C",
  '::-webkit-scrollbar': {
    width: 0,
    height: 0,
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
    fontSize: '12px',
    fontWeight: '400',
    color: '#5474FD',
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
  background: '#18181C',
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
 background: '#26262C',
  gap: '18px',
  padding: '12px 14px 12px 17px',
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
 span:{
  color: '#575B66',
 
 }
}))

export const CampCategoryText = styled(Box)(() => ({
  fontSize: '14px',
  fontWeight: 600,
  color: '#FFFFFF',
}))
