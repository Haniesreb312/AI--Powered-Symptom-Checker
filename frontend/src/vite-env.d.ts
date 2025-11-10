/// <reference types="vite/client" />

// Vite environment variables
interface ImportMetaEnv {
   readonly MODE: string;
   readonly DEV: boolean;
   readonly PROD: boolean;
   readonly VITE_API_URL: string;
   readonly VITE_KEYCLOAK_URL: string;
   readonly VITE_KEYCLOAK_REALM: string;
   readonly VITE_KEYCLOAK_CLIENT_ID: string;
   // Add other environment variables as needed
}

interface ImportMeta {
   readonly env: ImportMetaEnv;
}

// React DOM client types for React 19
declare module 'react-dom/client' {
   import { Container } from 'react-dom';

   export interface Root {
      render(children: React.ReactNode): void;
      unmount(): void;
   }

   export function createRoot(container: Container): Root;
   export function hydrateRoot(container: Container, initialChildren: React.ReactNode): Root;
}
