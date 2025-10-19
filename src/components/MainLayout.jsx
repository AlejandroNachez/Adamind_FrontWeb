import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { InteractionRequiredAuthError } from "@azure/msal-browser";
import { scopes } from "../config/msalConfig";
import Sidebar from "./generals/Sidebar";
import NavBarEndeavour from "./generals/Navbar";
import { Outlet } from "react-router-dom";
import { getPageTitle } from "../utils/pageTitles";
import { useLoader } from "../hook/LoaderContext";
import { setGlobalLoaderSetter } from "../services/api";
import { obtenerPermisos } from "../services/permisosServices";
import { useInactividadLogout } from "../hook/useInactividadLogout";

const MainLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [ubicacion, setUbicacion] = useState(null);
  const location = useLocation();
  const currentTitle = getPageTitle(location.pathname);
  const { isLoading, setIsLoading } = useLoader();
  const toggleSidebar = () => setIsSidebarOpen(prev => !prev);
  const { instance, accounts } = useMsal();
  useInactividadLogout();

  useEffect(() => {
    setGlobalLoaderSetter(setIsLoading);
  }, [setIsLoading]);

  // Validar sesión activa y redirigir si ha expirado
  useEffect(() => {
    const validarSesion = async () => {
      if (!accounts || accounts.length === 0) return;
  
      try {
        await instance.acquireTokenSilent({
          scopes: scopes.login,
          account: accounts[0],
        });
      } catch (error) {
        if (
          error instanceof InteractionRequiredAuthError ||
          error?.errorCode === "interaction_required" ||
          error?.errorCode === "refresh_token_expired"
        ) {
          console.warn("Sesión expirada. Redirigiendo a login...");
  
          // Limpiar sessionStorage
          sessionStorage.removeItem("permisos");
          sessionStorage.removeItem("unidadId");
          sessionStorage.removeItem("proveedorId");
          sessionStorage.removeItem("officeLocation");
  
          // ✅ Protección contra bucle de redirección
          if (!sessionStorage.getItem("redirectIniciado")) {
            sessionStorage.setItem("redirectIniciado", "true");
            instance.loginRedirect({
              scopes: scopes.login,
            });
          }
        } else {
          console.error("Error inesperado validando sesión:", error);
        }
      }
    };
  
    validarSesion();
  }, [instance, accounts]);
  // Obtener ubicación del usuario desde Microsoft Graph
  useEffect(() => {
    const obtenerUbicacion = async () => {
      if (!accounts || accounts.length === 0) return;
      try {
        const tokenResponse = await instance.acquireTokenSilent({
          scopes: scopes.login,
          account: accounts[0],
        });

        const graphResponse = await fetch(
          "https://graph.microsoft.com/v1.0/me?$select=officeLocation",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.accessToken}`,
            },
          }
        );

        const data = await graphResponse.json();
        const office = data.officeLocation?.trim();
        if (office) setUbicacion(office);
        else console.warn("Ubicación no definida en Graph para este usuario.");
      } catch (err) {
        console.error("Error al obtener la ubicación desde Microsoft Graph:", err);
      }
    };

    obtenerUbicacion();
  }, [instance, accounts]);

  // Cargar permisos una vez que tengamos ubicación y usuario
  useEffect(() => {
    const cargarPermisos = async () => {
      if (!accounts || accounts.length === 0 || !ubicacion) return;
      const correo = accounts[0].username;
      try {
        await obtenerPermisos(correo, ubicacion, instance, accounts[0], scopes.BackAccessAsUser);
      } catch (error) {
        console.error("Error al cargar permisos:", error);
      }
    };

    cargarPermisos();
  }, [accounts, instance, ubicacion]);

  return (
    <div className="flex flex-col h-screen bg-gray-100 relative">
      {isLoading && (
        <div className="fixed inset-0 bg-white bg-opacity-70 flex items-center justify-center z-[1000]">
          <div className="animate-spin rounded-full h-20 w-20 border-[6px] border-[#7b2f3d] border-t-transparent"></div>
        </div>
      )}

      <NavBarEndeavour
        toggleSidebar={toggleSidebar}
        isSidebarOpen={isSidebarOpen}
        pageTitle={currentTitle}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

        <main className="flex-1 overflow-y-auto p-5 z-0">
          <Outlet />
        </main>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40 sm:hidden"
          onClick={toggleSidebar}
        />
      )}
    </div>
  );
};

export default MainLayout;
