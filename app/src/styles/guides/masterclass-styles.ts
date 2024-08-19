import { Box, styled } from '@mui/material'

export const MasterclassCard = styled(Box)(() => ({
  minWidth: '345px',
  height: '174px',
  display: 'flex',
  flexDirection: 'column',
  gap: '5px',
  alignItems: 'flex-start',
  background: '#18181C',
  padding: '16px',
  borderRadius: '8px',
  fontFamily: 'DM Sans',

  ".date":{
    fontWeight: 400,
    fontSize: '12px',
    color: '#6B7280',
  },
  ".start":{
    fontWeight: 500,
    fontSize: '14px',
    color: '#D6FC3E',
    cursor:"pointer"
  }
}))

export const MasterClassColumn = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'flex-start',
  flexDirection: 'column',
  gap: '5px',
  '.topic': {
    fontWeight: 700,
    fontSize: '14px',
    color: '#FFFFFF',
  },
  '.amount': {
    fontWeight: 700,
    fontSize: '12px',
    color: '#D6FC3E',
  },
  '.rate': {
    fontWeight: 700,
    fontSize: '12px',
    color: '#6B7280',
  },
}))

export const TopicsCard = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '20px',
  color: '#D6FC3E',
  fontSize: '10px',
  fontWeight: 700,
  background: '#2A2A31',
  borderRadius: '4px',
  padding: '0 6px',
}))
