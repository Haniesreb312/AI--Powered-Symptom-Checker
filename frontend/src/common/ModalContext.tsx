import React, { createContext, useContext, useState } from 'react';
import ProfileModal from '../components/ProfileModal.tsx';

export interface ModalContextValue {
   openModal: (type: string) => void;
   closeModal: () => void;
}

export interface ModalContextProps {
   children: React.ReactNode;
}

const ModalContext = createContext<ModalContextValue | undefined>(undefined);

export function ModalProvider({ children }: ModalContextProps): React.ReactElement {
   const [currentModal, setCurrentModal] = useState(null);

   const openModal = (type: any) => setCurrentModal(type);
   const closeModal = () => setCurrentModal(null);

   return (
      <ModalContext.Provider value={{ openModal, closeModal }}>
         {children}
         {currentModal === 'profile' && <ProfileModal onClose={closeModal} />}
      </ModalContext.Provider>
   );
}

export const useModal = (): ModalContextValue => {
   const context = useContext(ModalContext);
   if (!context) {
      throw new Error('useModal must be used within a ModalProvider');
   }
   return context;
};
