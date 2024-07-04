import { Box, BoxProps, styled } from '@mui/material'

export const EventscardContainer = styled(Box)(() => ({
  minWidth: '345px',
  height: '286px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  borderRadius: '8px',
  padding: '10px 9px',
  background: '#18181C',
}))

interface EventsImageCardProps extends BoxProps {
  backgroundImage: string
}

export const EventsImageCard = styled(Box)<EventsImageCardProps>(
  ({ backgroundImage }) => ({
    position: 'relative',
    width: '327px',
    height: '171px',
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    borderRadius: '8px',
  }),
)

export const EventImage = styled(Box)(() => ({
  width: '90%',
  height: '38px',
  position: 'absolute',
  //   background: '#212126',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  color: '#D6FC3E',
  left: '12px',
  top: '20px',
}))

export const DayImage = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '45px',
  height: '45px',
  borderRadius: '8px',
  background: '#212126',
  padding:"2px",

  '.date': {
    fontSize: '14px',
    fontWeight: 700,
    textAlign: 'center',
  },
}))

export const EventText = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  gap: '5px',
  fontSize: '12px',
  fontWeight: 400,
  textAlign: 'center',
  color: '#575B66',
}))

export const InviteCard = styled(Box)(() => ({
  minWidth: '345px',
  height: '127px',
  boxShadow: '0px 5px 50px 0px #ABC2EB08',
  background: '#212126',
  borderRadius: '12px',
  backgroundImage: `url("/guides/hands.png")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right',
  padding: '14px 0 0 15px',
  display: 'flex',
  alignItems: 'flex-start',
  flexDirection: 'column',
  gap: '5px',
  '.friendstxt': {
    fontSize: '18px',
    fontWeight: 400,
    color: '#FFFFFF',
  },
  '.gifttxt': {
    fontSize: '13px',
    fontWeight: 400,
    color: '#484D70',
  },
}))

