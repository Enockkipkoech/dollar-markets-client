import React from 'react';
import { Avatar, AvatarGroup, Tooltip } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledAvatarGroup = styled(AvatarGroup)(({ theme }) => ({
  '& .MuiAvatar-root': {
    width: 20,
    height: 20,
    fontSize: 16,
    border: `1px solid ${theme.palette.background.paper}`,
  },
}));

const LinkedAvatars = ({ users }) => {
  return (
    <StyledAvatarGroup max={4} spacing="medium">
      {users.map((user) => (
        <Tooltip key={user.id} title={user.name} arrow>
          <Avatar 
            alt={user.name} 
            src={user.imageUrl}
            sx={{
              '&:hover': {
                cursor: 'pointer',
                transform: 'scale(1.1)',
                transition: 'transform 0.3s ease-in-out',
              },
            }}
          >
            {user.name.charAt(0)}
          </Avatar>
        </Tooltip>
      ))}
    </StyledAvatarGroup>
  );
};

export default LinkedAvatars;