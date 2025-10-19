import { useEffect } from "react";
import { useMsal } from "@azure/msal-react";
import { configurarMSAL } from "../services/api";
import { scopes } from "../config/msalConfig";

/**
 * Solo configura MSAL y activa la cuenta tras loginRedirect.
 */
const MsalTokenConfig = () => {
  const { instance } = useMsal();

  useEffect(() => {
    const url = window.location.href;

    // Detectar si venimos de logout
    const esPostLogout = url.includes("postlogout") || url.includes("logout");

    // handleRedirectPromise solo si no venimos de logout
    if (!esPostLogout) {
      instance
        .handleRedirectPromise()
        .then((response) => {
          console.log("MSAL redirect response:", response);

          if (response?.account) {
            instance.setActiveAccount(response.account);
            configurarMSAL(instance, scopes.BackAccessAsUser, response.account);
          } else {
            const cuentas = instance.getAllAccounts();
            if (cuentas.length > 0) {
              instance.setActiveAccount(cuentas[0]);
              configurarMSAL(instance, scopes.BackAccessAsUser, cuentas[0]);
            } else {
              console.warn("No se encontraron cuentas activas tras redirección.");
            }
          }
        })
        .catch((error) => {
          console.error("Error en handleRedirectPromise:", error);
        });
    } else {
      console.warn("Redirección post-logout detectada. No se ejecuta handleRedirectPromise.");
    }
  }, [instance]);

  return null;
};

export default MsalTokenConfig;