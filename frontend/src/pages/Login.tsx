import React from 'react';
import { useKeycloak } from '@react-keycloak/web';
import { Box, CircularProgress } from '@mui/material';
import keycloakLogo from '../assets/keycloak-logo.png';

const Login = (): React.ReactElement => {
   const { keycloak, initialized } = useKeycloak();

   if (!initialized) {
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

   return (
      <div className="login-container">
         <button
            onClick={() => keycloak.login({ redirectUri: `${window.location.origin}/home` })}
            className="login-button"
         >
            <img src={keycloakLogo} alt="Keycloak" className="login-button-icon" />
            Login with Keycloak
         </button>
      </div>
   );
};

export default Login;
