import { Box, styled } from '@mui/material'

export const BlogsCardContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  fontFamily: "DM Sans",

//   height: '191px',
  borderRadius: '8px',
  gap: '10px',
  padding: '10px 9px',
  background: '#18181C',
  '.author': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#575B66',
  },
  '.desc': {
    fontSize: '14px',
    fontWeight: '400',
    color: '#FFFFFF',
    lineHeight:"20px"
  },
}))
