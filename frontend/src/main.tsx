import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import { store } from './store';
import './index.css';
import BackgroundVideo from './common/BackgroundVideo';
import { ModalProvider } from './common/ModalContext';

const rootElement = document.getElementById('root');
if (!rootElement) {
   throw new Error(
      "Root element not found. Please ensure there is an element with id 'root' in your HTML.",
   );
}

ReactDOM.createRoot(rootElement).render(
   <Provider store={store}>
      <BackgroundVideo />
      <ModalProvider>
         <App />
      </ModalProvider>
   </Provider>,
);
