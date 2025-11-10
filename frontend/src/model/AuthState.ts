import User from './User.ts';

export interface AuthState {
   isAuthenticated: boolean;
   token: string | null;
   user: User | null;
   roles: [];
   isLoading: boolean;
   error: string | null;
}
