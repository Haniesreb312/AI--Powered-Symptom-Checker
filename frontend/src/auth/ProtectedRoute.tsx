import { useKeycloak } from '@react-keycloak/web';
import React from 'react';
import { useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { setAuth } from '../store/authSlice';

export interface ProtectedRouteProps {
   children: React.ReactNode;
   roles: string[];
}

const ProtectedRoute = ({ children, roles = [] }: ProtectedRouteProps) => {
   const { keycloak, initialized } = useKeycloak();
   const dispatch = useDispatch();

   if (!initialized) {
      return null;
   }

   if (!keycloak.authenticated) {
      return <Navigate to="/login" replace />;
   }

   const clientRoles = Object.values(keycloak.resourceAccess || {}).flatMap(
      client => client.roles || [],
   );

   dispatch(setAuth({ token: keycloak.token, roles: clientRoles, isAuthenticated: true }));

   if (roles.length > 0 && !roles.some(r => clientRoles.includes(r))) {
      return <Navigate to="/unauthorized" replace />;
   }

   return children;
};

export default ProtectedRoute;
