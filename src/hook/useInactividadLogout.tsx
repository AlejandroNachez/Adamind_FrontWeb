import { useEffect, useRef } from "react";
import { useMsal } from "@azure/msal-react";
import { useNavigate } from "react-router-dom";
import { AccountInfo, PublicClientApplication } from "@azure/msal-browser";

// Tiempo de inactividad permitido (en milisegundos)
// const TIEMPO_INACTIVIDAD_MS = 10 * 60 * 1000; // 10 minutos
const TIEMPO_INACTIVIDAD_MS = 100 * 60 * 1000; // 100 minutos
// const TIEMPO_INACTIVIDAD_MS = 0.1 * 60 * 1000; // 10 Segundos

export const useInactividadLogout = (): void => {
  const { instance, accounts } = useMsal();
  const navigate = useNavigate();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cerrarSesionPorInactividad = (): void => {
    console.warn("Sesión cerrada por inactividad");

    // Limpieza local previa al redirect
    sessionStorage.clear();
    localStorage.clear();

    instance.logoutRedirect({
      postLogoutRedirectUri: "/", // o tu URL definida
    });
  };

  const resetTimer = (): void => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(cerrarSesionPorInactividad, TIEMPO_INACTIVIDAD_MS);
  };

  useEffect(() => {
    if (!accounts || accounts.length === 0) return;

    const eventos: (keyof DocumentEventMap)[] = [
      "mousemove",
      "mousedown",
      "keydown",
      "scroll",
      "touchstart",
    ];

    eventos.forEach((evento) =>
      window.addEventListener(evento, resetTimer)
    );

    resetTimer();

    return () => {
      eventos.forEach((evento) =>
        window.removeEventListener(evento, resetTimer)
      );
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [accounts]);
};
