import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import { PersonalizeProvider } from 'cs-hero-banner-component';

const apiKey = import.meta.env.VITE_CS_API_KEY;
const deliveryToken = import.meta.env.VITE_CS_DELIVERY_TOKEN;
const environment = import.meta.env.VITE_CS_ENVIRONMENT;

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PersonalizeProvider
      apiKey={apiKey}
      deliveryToken={deliveryToken}
      environment={environment}
    >
      <App />
    </PersonalizeProvider>
  </React.StrictMode>,
);