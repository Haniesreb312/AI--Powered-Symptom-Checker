import { ReactKeycloakProvider } from '@react-keycloak/web';
import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ProtectedRoute from './auth/ProtectedRoute';
import keycloak from './config/keycloak';
import { ADMIN_ROLE, USER_ROLE } from './constants/constants';
import { Home } from './pages/Home.tsx';
import Login from './pages/Login.tsx';

function App(): React.ReactElement {
   return (
      <ReactKeycloakProvider
         authClient={keycloak}
         initOptions={{ pkceMethod: 'S256', onLoad: 'check-sso' }}
      >
         <BrowserRouter>
            <Routes>
               <Route path="/login" element={<Login />} />
               <Route
                  path="/*"
                  element={
                     <ProtectedRoute roles={[USER_ROLE, ADMIN_ROLE]}>
                        <Routes>
                           <Route path="/" element={<Navigate to="/home" replace />} />
                           <Route path="/home" element={<Home />} />
                           <Route
                              path="/unauthorized"
                              element={
                                 <div
                                    style={{
                                       padding: '2rem',
                                       textAlign: 'center',
                                    }}
                                 >
                                    <h1>Unauthorized Access</h1>
                                    <p>You don't have permission to access this resource.</p>
                                    <a href="/home">Return to Home</a>
                                 </div>
                              }
                           />
                        </Routes>
                     </ProtectedRoute>
                  }
               />
            </Routes>
         </BrowserRouter>
      </ReactKeycloakProvider>
   );
}

export default App;
