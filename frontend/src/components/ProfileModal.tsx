import React from 'react';
import { Box, CircularProgress } from '@mui/material';
import { useGetUserQuery } from '../store/userSlice';

export interface ProfileModalProps {
   onClose: () => void;
}

export default function ProfileModal({ onClose }: ProfileModalProps): React.ReactElement {
   const { data: user, isLoading, error } = useGetUserQuery();

   if (isLoading || !user) {
      return (
         <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100vh"
            gap={2}
         >
            <CircularProgress />
         </Box>
      );
   }

   if (error) return <div>Error loading user</div>;
   return (
      <div className="modal-overlay" onClick={onClose}>
         <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={onClose}>
               ✕
            </button>

            <h2>User Profile</h2>
            <p>
               <strong>Name:</strong> {user.firstName} {user.lastName}
            </p>
            <p>
               <strong>Email:</strong> {user.email}
            </p>
         </div>
      </div>
   );
}
