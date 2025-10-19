import axios from "axios";
import {
  IPublicClientApplication,
  AccountInfo,
} from "@azure/msal-browser";

// Referencias externas
let setLoaderExternamente: ((loading: boolean) => void) | undefined;
let msalInstance: IPublicClientApplication | null = null;
let msalScopes: string[] = [];
let msalAccount: AccountInfo | null = null;

// Instancia de Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Interceptor de petición
api.interceptors.request.use(
  async (config) => {
    setLoaderExternamente?.(true);

    if (msalInstance && msalAccount) {
      try {
        const isGraph = config.url?.startsWith("https://graph.microsoft.com");

        const tokenResponse = await msalInstance.acquireTokenSilent({
          scopes: isGraph ? ["User.Read"] : msalScopes,
          account: msalAccount,
        });

        // Asegurar que headers exista
        config.headers = config.headers ?? {};
        config.headers["Authorization"] = `Bearer ${tokenResponse.accessToken}`;
      } catch (error) {
        console.error("Error al obtener el token de acceso:", error);
      }
    }

    return config;
  },
  (error) => {
    setLoaderExternamente?.(false);
    return Promise.reject(error);
  }
);

// Interceptor de respuesta
api.interceptors.response.use(
  (response) => {
    setLoaderExternamente?.(false);
    return response;
  },
  (error) => {
    setLoaderExternamente?.(false);
    return Promise.reject(error);
  }
);

// Setters externos
export const setGlobalLoaderSetter = (setter: (loading: boolean) => void) => {
  setLoaderExternamente = setter;
};

export const configurarMSAL = (
  instance: IPublicClientApplication,
  scopes: string[],
  account: AccountInfo
) => {
  msalInstance = instance;
  msalScopes = scopes;
  msalAccount = account;
};

export const obtenerUsuarioMSAL = () => {
  return msalAccount?.username ?? "usuario-desconocido";
};

export default api;

export const leerUnidadIdDeSesion = (): number => {
  const raw = sessionStorage.getItem("unidadId");
  const id = raw ? parseInt(raw, 10) : NaN;
  if (!Number.isFinite(id)) {
    throw new Error(
      "unidadId no encontrado o inválido en sessionStorage. Asegúrate de setear sessionStorage.unidadId."
    );
  }
  return id;
};