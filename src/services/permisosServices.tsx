import api from "./api";
import axios from "axios";
import { PublicClientApplication, AccountInfo } from "@azure/msal-browser";
import { scopes } from "../config/msalConfig";

type Permiso = {
  usuario: string;
  idApp: string;
  idRol: string;
  seccion: string;
  pagina: string;
  path: string;
  crear: boolean;
  leer: boolean;
  modificar: boolean;
  borrar: boolean;
};

export const obtenerPermisos = async (
  correoUsuario: string,
  ubicacion: string,
  instance: PublicClientApplication,
  account: AccountInfo,
  scopesBack: string[]
): Promise<Permiso[]> => {
  try {
    const tokenResponse = await instance.acquireTokenSilent({
      scopes: scopesBack,
      account,
    });

    const response = await api.get(`/sc/${correoUsuario}/${ubicacion}`, {
      headers: {
        Authorization: `Bearer ${tokenResponse.accessToken}`,
      },
    });

    const permisosCrudos = response.data.permisos;
    const unidadId = response.data.unidadId;

    const permisosLimpios: Permiso[] = permisosCrudos.map((permiso: any) => ({
      usuario: permiso.usuario?.trim?.() ?? "",
      idApp: permiso.idApp?.trim?.() ?? "",
      idRol: permiso.idRol?.trim?.() ?? "",
      seccion: permiso.seccion?.trim?.() ?? "",
      pagina: permiso.pagina?.trim?.() ?? "",
      path: permiso.path?.trim?.() ?? "",
      crear: permiso.crear === "S",
      leer: permiso.leer === "S",
      modificar: permiso.modificar === "S",
      borrar: permiso.borrar === "S",
    }));

    const graphToken = await instance.acquireTokenSilent({
      scopes: scopes.login,
      account,
    });

    const graphResponse = await axios.get("https://graph.microsoft.com/v1.0/me", {
      headers: {
        Authorization: `Bearer ${graphToken.accessToken}`,
      },
    });

    const officeLocation = graphResponse.data.officeLocation ?? "";
    const userPrincipalName = graphResponse.data.userPrincipalName ?? "";
    const esUsuarioExterno = userPrincipalName.includes("#EXT#@edrsilver.onmicrosoft.com");

    sessionStorage.setItem("isUsExt", JSON.stringify(esUsuarioExterno));

    if (esUsuarioExterno) {
      if(unidadId !== "" && unidadId !== undefined && unidadId !== null) {
        sessionStorage.setItem("unidadId", unidadId ?? "");
      } 
      else{
        sessionStorage.setItem("proveedorId", officeLocation);
      }      
      //sessionStorage.setItem("unidadId", unidadId ?? "");
    } else {
      sessionStorage.setItem("unidadId", unidadId ?? "");
    }

    sessionStorage.setItem("permisos", JSON.stringify(permisosLimpios));

    // ✅ Evento global para forzar actualización en otros componentes
    window.dispatchEvent(new Event("permisosActualizados"));

    return permisosLimpios;
  } catch (error) {
    console.error("Error al obtener permisos, unidad u officeLocation:", error);
    return [];
  }
};
