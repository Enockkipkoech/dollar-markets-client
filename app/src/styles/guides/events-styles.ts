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
  width: '50px',
  height: '45px',
  borderRadius: '8px',
  background: '#212126',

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
