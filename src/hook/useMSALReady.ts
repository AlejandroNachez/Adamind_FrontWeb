import { useState, useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { configurarMSAL } from "../services/api";
import { scopes } from "../config/msalConfig";

export const useMSALReady = () => {
  const { instance } = useMsal();
  const [tokenListo, setTokenListo] = useState(false);

  useEffect(() => {
    const inicializarMSAL = async () => {
      try {
        const response = await instance.handleRedirectPromise();

        if (response?.account) {
          instance.setActiveAccount(response.account);
          configurarMSAL(instance, scopes.BackAccessAsUser, response.account);
          setTokenListo(true);
        } else {
          const cuentas = instance.getAllAccounts();
          if (cuentas.length > 0) {
            instance.setActiveAccount(cuentas[0]);
            configurarMSAL(instance, scopes.BackAccessAsUser, cuentas[0]);
            setTokenListo(true);
          }
        }
      } catch (error) {
        console.error("MSAL error:", error);
      }
    };

    inicializarMSAL();
  }, [instance]);

  return tokenListo;
};

