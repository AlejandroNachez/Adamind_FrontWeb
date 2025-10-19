import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { MsalProvider } from '@azure/msal-react';
import { PublicClientApplication } from '@azure/msal-browser';
import { msalConfig } from './config/msalConfig'; 
import ErrorBoundary from './components/error/ErrorBoundary'; 
import { LoaderProvider } from "./hook/LoaderContext.js";
import { AlertaProvider } from './components/generals/AlertaGlobal.js';
import MsalTokenConfig from './hook/msalTockenConfig.js';
import { PermisosProvider } from './hook/PermisosContext.js';

// Control de versiones para configuracion de cache y cokies 
const CURRENT_VERSION = "1.0.1";
const APP_ENV = import.meta.env.MODE; // 'development' o 'production'
const versionKey = `app_version_${APP_ENV}`;

if (localStorage.getItem(versionKey) !== CURRENT_VERSION) {
  localStorage.clear();
  sessionStorage.clear();
  document.cookie.split(";").forEach(c => {
    document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/");
  });
  localStorage.setItem(versionKey, CURRENT_VERSION);
  setTimeout(() => window.location.reload(), 100); // asegura persistencia antes de recargar
}

// Inicializa la instancia de MSAL
const msalInstance = new PublicClientApplication(msalConfig);

  msalInstance.initialize().then(() => {
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <ErrorBoundary>
          <MsalProvider instance={msalInstance}>
            <MsalTokenConfig /> 
            <LoaderProvider>
              <AlertaProvider>
                <PermisosProvider>
                  <App />
                </PermisosProvider>              
              </AlertaProvider>            
            </LoaderProvider>
          </MsalProvider>
        </ErrorBoundary>
      </React.StrictMode>,
    );
  });