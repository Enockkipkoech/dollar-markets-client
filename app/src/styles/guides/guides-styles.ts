import { Height, WidthFull } from '@mui/icons-material'
import { Box, styled } from '@mui/material'

export const GuideContainer = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '15px',
}))

export const GuideWrapper = styled(Box)(() => ({
  width: '95%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '15px',
  padding: '5% 0',
  fontFamily: 'DM Sans',
  '.header': {
    width: '100%',
    color: '#FFFFFF',
    fontSize: '18px',
    fontWeight: '400',
    textAlign: 'flex-start',
  },
}))

export const GuidesContentContainer = styled(Box)(() => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: '10px',
}))
export const GuidesCard = styled(Box)(() => ({
  minWidth: '151.5px',
  minHeight: '111px',
  background: '#18181C',
  borderRadius: '8px',
  padding: '12px',
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  gap: '10px',
  cursor: 'pointer',
  // border:"1px solid red"
  '.title': {
    color: '#F9FAFB',
    fontWeight: 700,
    fontSize: '12px',
    textAlign: 'center',
  },
}))

export const GuideImageContainer = styled(Box)(() => ({
  width: '48px',
  height: '48px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#37415133',
  borderRadius: '10px',
}))

// card

export const GuideCardContainer = styled(Box)(() => ({
  minWidth: '335px',
  minHeight: '147px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: '#18181C',
  padding: '4px',
  gap: '5px',
  // padding: '15px 19px 10px 0',
  borderRadius: '8px',
  // border: '1px solid red',

  '.seo': {
    fontSize: '24px',
    fontWeight: '400',
    color: '#FFFFFF',
  },

  '.mark': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#575B66',
  },
  '.lesson': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#575B66',
  },
  '.time': {
    fontSize: '10px',
    fontWeight: '400',
    color: '#5474FD',
  },
  '.connie': {
    fontSize: '12px',
    fontWeight: '400',
    color: '#575B66',
  },
  '.contenttxt': {
    width: '178px',
    fontSize: '12px',
    fontWeight: '400',
    color: '#FFFFFF',
  },
}))

export const GdCardImg = styled(Box)(() => ({
  width: '100px',
  Height: '100px',
  img: {
    width: '100%',
    borderRadius: '8px',
    img: {
      Width: '100px',
      Height: '100px',
      // image properties making it cover
      objectFit: 'contain',
      objectPosition: 'center',
      backgroundSize: 'contain',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    },
  },
}))

export const GuidesColumn = styled(Box)(() => ({
  minWidth: '200px',
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'center',
  flexDirection: 'column',
  gap: '5px',
}))

export const GuidesFlex = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',

  '.jobstxt': {
    color: '#575B66',
    fontWeight: 400,
    fontSize: '12px',
  },
}))

export const GuidesButton = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  // minWidth: '108px',
  padding: '6px 10px',
  borderRadius: '4px',
  border: '1px solid  #FFFFFF',
  cursor: 'pointer',
  '.text': {
    fontWeight: 400,
    fontSize: '12px',
    color: '#FFFFFF',
  },
}))
export const GuidesSButton = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  padding: '4px 6px',
  fontWeight: '400',
  fontSize: '12px',
  color: '#575B66',
  background: '#232329',
  borderRadius: '3px',
}))
export const GuidesSingleCard = styled(Box)(() => ({
  minWidth: '345px',
  minHeight: '260px',
  display: 'flex',
  alignItems: 'flex-start',
  flexDirection: 'column',
  padding: '10px 9px',
  background: '#18181C',
  borderRadius: '8px',
  '.title': {
    fontWeight: 400,
    fontSize: '16px',
    color: '#FFFFFF',
  },
  '.content': {
    fontWeight: 400,
    fontSize: '12px',
    color: '#FFFFFF',
    lineHeight: '20px',
  },
  '.text': {
    fontWeight: '400',
    fontSize: '12px',
    color: '#FFFFFF',
    lineHeight: '20px',
  },
}))

export const CardImg = styled(Box)(() => ({
  width: '100%',
  // height: '70px',
  img: {
    width: '100%',
    borderRadius: '8px 8px 0 0',
    objectFit: 'cover',
    // objectPosition: 'center',
    // backgroundSize: 'cover',
    // backgroundPosition: 'center',
    // backgroundRepeat: 'no-repeat',
  },
}))

export const MentorsButton = styled(Box)(() => ({
  display: 'flex',
  width: '255px',
  height: '50px',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '8px',
  minWidth: '108px',
  padding: '10px 18px',
  borderRadius: '8px',
  cursor: 'pointer',
  background: '#D6FC3E',
  '.text': {
    fontWeight: 700,
    fontSize: '14px',
    color: '#131316',
  },
}))
