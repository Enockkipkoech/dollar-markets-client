import { Box, styled } from '@mui/material'

export const WorkOnlineContainer = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  marginBottom: '15px',
}))

export const WorkOnlineWrapper = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  // padding: "5px 10px",
  fontFamily: 'Montserrat',
  width: '100%',
  gap: '15px',
}))

export const WorkOnlineBox = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
}))

export const WorkOnlineTitle = styled(Box)(() => ({
  color: '#111111',
  fontSize: '18px',
  fontWeight: 700,
}))

export const WorkOnlineSort = styled(Box)(() => ({
  color: '#242424',
  fontWeight: 400,
  fontSize: '12px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
}))

export const WorkOnlineCards = styled(Box)(() => ({
  display: 'flex',
  width: '100%',
  height: '100%',
}))

export const WorkOnlineCard = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  borderRadius: '10px',
  // border: '1px solid #CCCCCC',
  background: '#18181C',
  flex: '1',
}))

export const CardData = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  padding: '15px',
}))

export const ImageWrapper = styled(Box)`
  width: 100%;
  height: 150px;
  position: relative;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
  }
`

export const NewsHeader = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  height: 'auto',
}))

export const NewsSubtitle = styled(Box)(() => ({
  fontSize: '12px',
  color: '#575B66',
  fontFamily: 'DM Sans',
  fontWeight: 400,
}))

export const NewsUpdate = styled(Box)(() => ({
  display: 'flex',
  gap: '10px',
  justifyContent: 'center',
  alignItems: 'center',
}))

export const IconWrapper = styled(Box)`
  position: relative;
  width: 50px;
  height: 35px;
`

export const FollowBtn = styled(Box)(() => ({
  display: 'flex',
  border: '1px solid #CCCCCC',
  color: '#CCCCCC',
  borderRadius: '3px',
  fontSize: '10px',
  padding: '2px 10px',
  justifyContent: 'center',
  alignItems: 'center',
  height: '22px',
  fontFamily: 'DM Sans',
}))

export const MainNews = styled(Box)(() => ({
  display: 'flex',
  fontWeight: 700,
  fontSize: '20px',
  lineHeight: '26px',
  padding: '10px 0 15px 0',
  color: '#FFFFFF',
  fontFamily: 'DM Sans',
}))

export const NewsSocials = styled(Box)(() => ({
  display: 'flex',
}))

export const JoinCard = styled(Box)(() => ({
  display: 'flex',
  height: '232px',
  width: '100%',
  background: '#101010',
  borderRadius: '8px',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
}))

export const JoinGrid = styled(Box)(() => ({
  display: 'flex',
  width: '97%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: '10px',
}))

export const JoinGrid1 = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'start',
  justifyContent: 'center',
  width: 'auto',
  gap: '10px',
}))

export const JoinGrid2 = styled(Box)(() => ({
  display: 'flex',
  height: '100%',
  width: 'auto',
}))

export const JoinTitle = styled(Box)(() => ({
  color: '#FFFFFF',
  fontSize: '16px',
  fontWeight: 700,
  width: '100%',
  fontFamily: 'DM Sans',
}))

export const StartBtn = styled(Box)(() => ({
  backgroundColor: '#D6FC3E',
  alignItems: 'center',
  display: 'flex',
  height: '31px',
  width: '90px',
  borderRadius: '3px',
  fontFamily: 'Plus Jakarta Sans',
  color: '#000000',
  fontWeight: '600',
  fontSize: '12px',
  textAlign: 'center',
  justifyContent: 'center',
}))

export const CarouselContainer = styled(Box)(() => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  height: '100%',
  position: 'relative',
  overflowY: 'hidden',
  overflowX: 'auto',
  zIndex: 1,
  marginTop: '10px',
  '&::-webkit-scrollbar': {
    display: 'none',
  },
}))
