import { StrictMode } from 'react';
import App from './app/app';

// Wrapper simples para o App React sem BrowserRouter
// (o Angular já gerencia o routing)
export const RemoteApp = () => {
  return (
    <StrictMode>
      <App />
    </StrictMode>
  );
};

export default RemoteApp;
