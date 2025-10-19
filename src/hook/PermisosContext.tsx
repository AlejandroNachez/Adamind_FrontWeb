import React, { createContext, useContext, useEffect, useState } from "react";
import { obtenerPermisos } from "../services/permisosServices";
import { PublicClientApplication, AccountInfo } from "@azure/msal-browser";

interface PermisosContextType {
  permisos: any[];
  proveedorId: string;
  unidadId: string;
  isUsuarioExterno: boolean;
  refrescarPermisos: (
    correo: string, 
    ubicacion: string, 
    instance: PublicClientApplication, 
    account: AccountInfo, 
    scopesBack: string[]
  ) => Promise<void>;
}

const PermisosContext = createContext<PermisosContextType | null>(null);

export const usePermisos = () => {
  const context = useContext(PermisosContext);
  if (!context) throw new Error("usePermisos debe usarse dentro de PermisosProvider");
  return context;
};

export const PermisosProvider = ({ children }: { children: React.ReactNode }) => {
  const [permisos, setPermisos] = useState<any[]>([]);
  const [proveedorId, setProveedorId] = useState<string>("");
  const [unidadId, setUnidadId] = useState<string>("");
  const [isUsuarioExterno, setIsUsuarioExterno] = useState<boolean>(false);

  const refrescarPermisos = async (
    correo: string,
    ubicacion: string,
    instance: PublicClientApplication,
    account: AccountInfo,
    scopesBack: string[]
  ) => {
    await obtenerPermisos(correo, ubicacion, instance, account, scopesBack);
    const p = sessionStorage.getItem("permisos");
    const prov = sessionStorage.getItem("proveedorId") || "";
    const unidad = sessionStorage.getItem("unidadId") || "";
    const externo = sessionStorage.getItem("isUsExt") === "true";

    setPermisos(p ? JSON.parse(p) : []);
    setProveedorId(prov);
    setUnidadId(unidad);
    setIsUsuarioExterno(externo);
  };

  useEffect(() => {
    const p = sessionStorage.getItem("permisos");
    const prov = sessionStorage.getItem("proveedorId") || "";
    const unidad = sessionStorage.getItem("unidadId") || "";
    const externo = sessionStorage.getItem("isUsExt") === "true";

    setPermisos(p ? JSON.parse(p) : []);
    setProveedorId(prov);
    setUnidadId(unidad);
    setIsUsuarioExterno(externo);

    const actualizar = () => {
      const p = sessionStorage.getItem("permisos");
      const prov = sessionStorage.getItem("proveedorId") || "";
      const unidad = sessionStorage.getItem("unidadId") || "";
      const externo = sessionStorage.getItem("isUsExt") === "true";

      setPermisos(p ? JSON.parse(p) : []);
      setProveedorId(prov);
      setUnidadId(unidad);
      setIsUsuarioExterno(externo);
    };

    window.addEventListener("permisosActualizados", actualizar);
    return () => window.removeEventListener("permisosActualizados", actualizar);
  }, []);

  return (
    <PermisosContext.Provider value={{ permisos, proveedorId, unidadId, isUsuarioExterno, refrescarPermisos }}>
      {children}
    </PermisosContext.Provider>
  );
};