import { useNavigate, useLocation  } from "react-router-dom";
import {
  FaFileAlt,
  FaChartLine,
  FaFolderOpen,
  FaThLarge,
  FaChartBar,
  FaUnlock,
  FaFileSignature,
  FaWeight,
  FaCogs,
  FaRecycle,
  FaFileExport,
  FaTable,
  FaUserMd,
  FaNotesMedical,
  FaLock, 
  FaHandHoldingHeart,
  FaSearch,
  FaVials, 
  FaPlane,
  FaDrumSteelpan,
  FaUsers,
  FaSync,
  FaUserPlus,
  FaClipboardList,
  FaAddressCard,
  FaBuffer,
  FaLaptop,
  FaUser
} from "react-icons/fa";
import { FaVial } from "react-icons/fa6";
import { LiaIndustrySolid, LiaCogSolid } from "react-icons/lia";
import { MdOutlineSecurity, MdPrecisionManufacturing, MdFactory, MdEmail } from "react-icons/md";
import { HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";
import { useMsal } from "@azure/msal-react";
import { useEffect, useState } from "react";
import { useMSALReady } from "../hook/useMSALReady";
import { TbNetwork } from "react-icons/tb";

// Card genérica para todas excepto Contratos
function Card(props) {
  const { id, icon: Icon, title, route } = props;
  const navigate = useNavigate();  

  return (
    <div
      id={id}
      className="w-64 p-4 bg-white border border-gray-300 rounded-lg shadow-md cursor-pointer hover:bg-gray-200 transition"
      onClick={() => navigate(route)}
    >
      <div className="flex items-center space-x-3">
        <Icon className="text-[#b32b36] text-2xl" />
        <span className="text-black text-base font-medium">{title}</span>
      </div>
    </div>
  );
}

// Card específica para Contratos con datos dinámicos
function CardContratos() {
  const navigate = useNavigate();
  const { totalContratos, isLoading, error } = useContratos();

  return (
    <div
      id="card-contratos"
      className="relative w-64 p-4 bg-white border border-gray-300 rounded-lg shadow-md cursor-pointer hover:bg-gray-200 transition"
      onClick={() => navigate("/PaginaContratos")}
    >
      <div className="absolute top-2 right-3 text-xs text-gray-500 font-normal">
        No. {isLoading ? "..." : totalContratos}
      </div>

      <div className="flex items-center space-x-3">
        <FaFileAlt className="text-[#b32b36] text-2xl" />
        <span className="text-black text-base font-medium">Contratos</span>
      </div>

      {error && (
        <div className="text-red-500 text-xs mt-2">{error}</div>
      )}
    </div>
  );
}

function HomePage() {
  const { accounts } = useMsal();
  const navigate = useNavigate();
  const tokenListo = useMSALReady();

  useEffect(() => {
    if (!tokenListo) return;

    const rutaPendiente = localStorage.getItem("rutaPendiente");

    if (rutaPendiente && rutaPendiente.includes("rdnt=JA")) {
      localStorage.removeItem("rutaPendiente"); // Limpiar para no repetir
      navigate(rutaPendiente, { replace: true });
      return;
    }

    // Si no hay ruta pendiente, podrías mantener el resto de lógica aquí si deseas
  }, [tokenListo]);


  const user = accounts[0] || {
    name: "Usuario",
    username: "sin.correo@dominio.com",
  };

  // Permisos desde sessionStorage
  /* ********************************************************************************************************************************************* */
  //Modulos de contratos
  //* Rol Proveedor
  const [puedeVerContratos, setPuedeVerContratos] = useState(false);
  const [puedeVerAvances, setPuedeVerAvances] = useState(false);
  //* Rol administrador
  const [puedeVerAdministracion, setPuedeVerAdministracion] = useState(false);
  const [puedeVerAdministracionAvance, setPuedeVerAdministracionAvance] = useState(false);
  //* Power App
  const [puedeVerDatosOpPApp, setPuedeVerDatosOpPApp] = useState(false);
  const [puedeVerLiberarRegistrosPApp, setPuedeVerLiberarRegistrosPApp] = useState(false);  
  const [puedeVerBasculaOpPApp, setPuedeVerBasculaOpPApp] = useState(false);
  //* Power BI
  const [puedeVerAnalisisOpPBi, setPuedeVerAnalisisOpPBi] = useState(false);
  //Servicio Médico
  const [puedeVerServicioMedicoPBi, setPuedeVerServicioMedicoPBi] = useState(false);
  const [puedeVerConcentradoServicioMedicoPBi, setPuedeVerConcentradoServicioMedicoPBi] = useState(false);
  //* Gestiòn de vehiculos
  const [puedeVerGvRuta, setPuedeVerGvRuta] = useState(false);
  //* Gestiòn de residuos
  const [puedeVerRsResiduo, setPuedeVerRsResiduo] = useState(false);
  const [puedeVerRsCatProvServ, setPuedeVerRsCatProvServ] = useState(false);
  const [puedeVerRsCatAreaProc, setPuedeVerRsCatAreaProc] = useState(false);
  const [puedeVerRsCatResiduosCaract, setPuedeVerRsCatResiduosCaract] = useState(false);
  const [puedeVerRsPBi, setPuedeVerRsPBi] = useState(false);
  //* Prevsis
  const [puedeVerCatCuerpo, setPuedeVerCatCuerpo] = useState(false);
  const [puedeVerCatDpto, setPuedeVerCatDpto] = useState(false);
  const [puedeVerCatCausa, setPuedeVerCatCausa] = useState(false);
  const [puedeVerCatClasifiacionIncidente, setPuedeVerClasifiacionIncidente] = useState(false);
  const [puedeVerCatEquipo, setPuedeVerCatEquipo] = useState(false);
  const [puedeVerCatTipoAccidente, setPuedeVerCatTipoAccidente] = useState(false);
  const [puedeVerCatPcrc, setPuedeVerCatPcrc] = useState(false);
  const [puedeVerCatTipoAcc, setPuedeVerCatTipoAcc] = useState(false);
  const [puedeVerSeguridadPage, setPuedeVerSeguridadPage] = useState(false);
  const [puedeVerPSPage, setPuedeVerPSPage] = useState(false);
  //* Roles de Seguridad 
  const [puedeVerRolSegurudad, setPuedeVerRolSeguridiadPage] = useState(false);
  //* Recursos Humanos
  /** FORMATO DE ALTA DE EMPLEADOS */
  const [puedeVerFormatoAltaApp, setPuedeVerFormatoAltaApp] = useState(false);
  /** FORMATO DE SALIDA DE EMPLEADOS */
  const [puedeVerFormatoSalidaPApp, setPuedeVerFormatoSalidaPApp] = useState(false);
  /** CARGA DE EMPLEADOS */
  const [puedeVerCargaHeadcount, setPuedeVerCargaHeadcount] = useState(false);   
  //* TIO's
  /** PowerApp - Asignar correo /Ti/AsignarCorreo*/
  const [puedeVerAsignarCorreo, setPuedeVerAsignarCorreo] = useState(false);
  /** PowerApp - Access network  "/Ti/AccessNetwork"*/
  const [puedeVerAccessNetwork, setPuedeVerAccessNetwork] = useState(false);
  /** PowerApp - Aprobadores /Ti/Aprobadores*/
  const [puedeVerAprobadores, setPuedeVerAprobadores] = useState(false);
  /** PowerApp - Equipo /Ti/Equipo*/
  const [puedeVerEquipo, setPuedeVerEquipo] = useState(false);
  /** PowerApp - Sistema /Ti/Sistema*/
  const [puedeVerSistema, setPuedeVerSistema] = useState(false);

  //*PM KPIs
  const [puedeVerPmKpis, setPuedeVerPmKpis] = useState(false);  
  //*PM ANALISIS DE ORDENES DE TRABAJO
  // /Pm/OrdenesT
  const [puedeVerPmOrdenesT, setPuedeVerPmOrdenesT] = useState(false);  
  //Servicio Médico
  const [puedeVerServicioMedicoPApp, setPuedeVerServicioMedicoPApp] = useState(false);
  const [puedeVerCatalogoDiagnosticosPApp, setPuedeVerCatalogoDiagnosticosApp] = useState(false);
  const [puedeVerGestionRegistrosPApp, setPuedeVerGestionRegistrosPApp] = useState(false);
  /********/
  const [puedeVerSMReporteA, setPuedeVerSMReporteA] = useState(false);
  const [puedeVerSMReporteAtbl, setPuedeVerSMReporteAtbl] = useState(false);
  const [puedeVerSMReporteCap, setPuedeVerSMReporteCap] = useState(false);
  const [puedeVerSMReporteCtbl, setPuedeVerSMReporteCtbl] = useState(false);
  const [puedeVerSMReporteI, setPuedeVerSMReporteI] = useState(false);
  const [puedeVerSMReporteItbl, setPuedeVerSMReporteItbl] = useState(false);
  const [puedeVerSMReporteAlc, setPuedeVerSMReporteAlc] = useState(false);
  const [puedeVerSMReporteAlcTbl, setpuedeVerSMReporteAlcTbl] = useState(false);
  const [puedeVerSMReporteAnt, setPuedeVerSMReporteAnt] = useState(false);
  const [puedeVerSMReporteAntTbl, setpuedeVerSMReporteAntTbl] = useState(false);
  const [puedeVerSMInformeM, setPuedeVerSMInformeM] = useState(false);
  const [puedeVerSMDashboard, setPuedeVerSMDashboard] = useState(false);

  const [puedeVerSMCatPuesto, setPuedeVerSMCatPuesto] = useState(false);

  //* Datos de planta
  const [puedeVerDplReportePBi, setPuedeVerDplReportePBi] = useState(false);
  const [puedeVerDplBTrituracion, setPuedeVerDplBTrituracion] = useState(false);
  const [puedeVerDplBMolienda, setPuedeVerDplBMolienda] = useState(false);
  const [puedeVerDplBFlotacion, setPuedeVerDplBFlotacion] = useState(false);
  const [puedeVerDplBReactivo, setPuedeVerDplBReactivo] = useState(false);
  const [puedeVerDplBEspesamiento, setPuedeVerDplBEspesamiento] = useState(false);
  //* PowerBi */
  const [puedeVerDplIndicadores, setPuedeVerDplIndicadores ] = useState(false);

  //* Vacaciones
  //* /Vacation
  const [puedeVerVac, setPuedeVerVac] = useState(false);
  //* /Vc/CatOt
  const [puedeVerVcCatOt, setPuedeVerVcCatOt] = useState(false);
  //* /Vc/CatIn
  const [puedeVerVcCatIn, setPuedeVerVcCatIn] = useState(false);
  //* /Vc/HeadCE                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
  const [puedeVerHeadCE, setPuedeVerHeadCE] = useState(false);
  //* /VacationAdmin
  const [puedeVerVacAdmin, setPuedeVerVacAdmin] = useState(false);

  /* ********************************************************************************************************************************************* */

  const evaluarPermisos = () => {
    const permisosStr = sessionStorage.getItem("permisos");
    if (!permisosStr) return;
    try {
      const permisos = JSON.parse(permisosStr);
      if (!Array.isArray(permisos)) throw new Error("Permisos mal formateados");
      //Modulos de contratos
              //*  -- Modulos de contratos -- *//
            //* Rol Proveedor
            setPuedeVerContratos(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/paginacontratos" && p.leer));
            setPuedeVerAvances(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/avancespage" && p.leer));
            //* Rol administrador
            setPuedeVerAdministracion(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/administradorcontrato" && p.leer));
            setPuedeVerAdministracionAvance(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/administradoravance" && p.leer));
            //* Power App                    
            setPuedeVerDatosOpPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/datosoppapp" && p.leer));
            setPuedeVerLiberarRegistrosPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/liberarregistrospapp" && p.leer));            
            setPuedeVerBasculaOpPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/basculaoppapp" && p.leer));
            //* Power BI
            setPuedeVerAnalisisOpPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/analisisoppbi" && p.leer));
            //* Gestiòn de vehiculos
            setPuedeVerGvRuta(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/gvrutapage" && p.leer));
            //* Gestiòn de residuos
            setPuedeVerRsResiduo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuospage" && p.leer));
            setPuedeVerRsCatProvServ(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catprovserv" && p.leer));
            setPuedeVerRsCatAreaProc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catareaproc" && p.leer));
            setPuedeVerRsCatResiduosCaract(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catresiduoscaract" && p.leer));
            setPuedeVerRsPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/residuosbi" && p.leer));          
            //* Prevsis
            setPuedeVerCatEquipo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catequipo" && p.leer)); //*           
            setPuedeVerCatTipoAccidente(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/cataccidentevehicular" && p.leer));//*       
            setPuedeVerCatDpto(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catdpto" && p.leer));//*
            setPuedeVerCatCuerpo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catpartescuerpo" && p.leer));            
            setPuedeVerCatCausa(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catcausa" && p.leer));//*
            setPuedeVerClasifiacionIncidente(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/clasificacionincidente" && p.leer));//*            
            setPuedeVerCatPcrc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catpcrc" && p.leer));            
            setPuedeVerCatTipoAcc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/cattipoacc" && p.leer));//*
            setPuedeVerSeguridadPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/seguridadpage" && p.leer));
            setPuedeVerPSPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pSeguridad/PSPage" && p.leer));
            //* Roles de Seguridad 
            setPuedeVerRolSeguridiadPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rolseguridadpage" && p.leer));
            //* Recursos Humanos
            setPuedeVerFormatoAltaApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rh/altausr" && p.leer));
            setPuedeVerFormatoSalidaPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/formatosalidapapp" && p.leer));
            setPuedeVerCargaHeadcount(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rh/cargaheadcount" && p.leer));
            //* TIO's
            setPuedeVerAsignarCorreo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/asignarcorreo" && p.leer));
            setPuedeVerAprobadores(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/aprobadores" && p.leer));
            setPuedeVerEquipo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/equipo" && p.leer));
            setPuedeVerSistema(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/sistema" && p.leer));
            
            setPuedeVerAccessNetwork(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/accessnetwork" && p.leer));
            //*PM KPIs
            setPuedeVerPmKpis(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/Pm/KPIs" && p.leer));
            //*PM ANALISIS DE ORDENES DE TRABAJO
            setPuedeVerPmOrdenesT(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/Pm/OrdenesT" && p.leer));
            //* Servicio Médico
            setPuedeVerServicioMedicoPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/serviciomedicopapp" && p.leer));
            setPuedeVerCatalogoDiagnosticosApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/catalogodiagnosticospapp" && p.leer));
            setPuedeVerGestionRegistrosPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/gestionregistrospapp" && p.leer));
            setPuedeVerServicioMedicoPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/serviciomedicopbi" && p.leer));
            setPuedeVerConcentradoServicioMedicoPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/concentradoserviciomedicopbi" && p.leer));
            /********/
            setPuedeVerSMReporteA(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportea" && p.leer));
            setPuedeVerSMReporteAtbl(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reporteatbl" && p.leer));
            setPuedeVerSMReporteCap(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportecap" && p.leer));
            setPuedeVerSMReporteCtbl(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportecaptbl" && p.leer));
            setPuedeVerSMReporteI(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportei" && p.leer));
            setPuedeVerSMReporteItbl(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reporteitbl" && p.leer));
            setPuedeVerSMReporteAlc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportealc" && p.leer));
            setpuedeVerSMReporteAlcTbl(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reportealctbl" && p.leer));

            setPuedeVerSMReporteAnt(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reporteanat" && p.leer));
            setpuedeVerSMReporteAntTbl(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/reporteanttbl" && p.leer));
            setPuedeVerSMCatPuesto(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/catpuesto" && p.leer));
            setPuedeVerSMInformeM(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/informepb" && p.leer));
            setPuedeVerSMDashboard(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/dashboard" && p.leer));
            //* Datos de planta
            setPuedeVerDplReportePBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/reportepbi" && p.leer));
            setPuedeVerDplBTrituracion(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/btrituracion" && p.leer));
            setPuedeVerDplBMolienda(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/bmolienda" && p.leer));
            setPuedeVerDplBFlotacion(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/bflotacion" && p.leer));
            setPuedeVerDplBReactivo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/breactivo" && p.leer));
            setPuedeVerDplBEspesamiento(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/bespesamiento" && p.leer));
            //** PowerBi */
            ///Dpl/Indicadores
            setPuedeVerDplIndicadores(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/indicadoresd" && p.leer));
            //* Vacation
            setPuedeVerVac(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vacation" && p.leer));
            //* /Vc/CatOt
            setPuedeVerVcCatOt(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/grantedd" && p.leer));
            //* /Vc/CatIn
            setPuedeVerVcCatIn(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/days" && p.leer));
            setPuedeVerHeadCE(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/hdemployee" && p.leer));
            //* /VacationAdmin
            setPuedeVerVacAdmin(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/VacationAdmin" && p.leer));
    } catch (error) {
      console.error("Error al leer o procesar permisos del sessionStorage:", error);
    }
  };

  useEffect(() => {
    if (accounts.length === 0) {
      navigate("/");
    }
  }, [accounts, navigate]);

  useEffect(() => {
    evaluarPermisos();
    // Evento personalizado para recargar permisos cuando sean actualizados
    const actualizar = () => evaluarPermisos();
    window.addEventListener("permisosActualizados", actualizar);

    return () => {
      window.removeEventListener("permisosActualizados", actualizar);
    };
  }, []);


  const obtenerPermisosPorSeccion = () => {
    const permisosStr = sessionStorage.getItem("permisos");
    if (!permisosStr) return {};
    try {
      const permisos = JSON.parse(permisosStr);
      if (!Array.isArray(permisos)) return {};

      const agrupados = {};
      permisos
        .filter(p => p.leer)
        .forEach(p => {
          const seccion = p.seccion?.trim() || "Sin sección";
          if (!agrupados[seccion]) agrupados[seccion] = [];
          agrupados[seccion].push(p);
        });

      return agrupados;
    } catch (err) {
      console.error("Error al agrupar permisos por sección:", err);
      return {};
    }
  };

  const getInfoRuta = (ruta) => {
    switch (ruta) {
      /* ************************************************************************************************************************************** */
      /* Configuración de plataforma */      
      case "/RolSeguridadPage":
        return { icon: MdOutlineSecurity, titulo: "Rol de seguridad" };
      /* ************************************************************************************************************************************** */
      /* Modulos de contratos */
      case "/PaginaContratos":
        return { icon: FaFileAlt, titulo: "Contratos" };
      case "/AvancesPage":
        return { icon: FaChartLine, titulo: "Estimaciones" };
      case "/AdministradorContrato":
        return { icon: FaFolderOpen, titulo: "Administrador" };
      case "/AdministradorAvance":
        return { icon: HiOutlineDocumentMagnifyingGlass, titulo: "Consulta de estimaciones" };
      /* ************************************************************************************************************************************** */
      /* Power App */
      case "/DatosOpPApp":
        return { icon: FaThLarge, titulo: "Datos de operación" };
      case "/LiberarRegistrosPApp":
        return { icon: FaUnlock, titulo: "Liberar registros" };      
      case "/BasculaOpPApp":
        return { icon: FaWeight, titulo: "Báscula" };
      /* ************************************************************************************************************************************** */
      /* Power BI */
      case "/AnalisisOpPBi":
        return { icon: FaChartBar, titulo: "Análisis de operación" };     
      /* ************************************************************************************************************************************** */
      /* Gestión de ruta */
      case "/GvRutaPage":
        return { icon: FaFileSignature, titulo: "Gestión de viajes" };
      /* ************************************************************************************************************************************** */
      /* Gestión de Residuos */
      case "/ResiduosPage":
        return { icon: FaRecycle, titulo: "Gestión de residuos" };
      case "/Residuos/CatProvServ":
        return { icon: FaCogs, titulo: "Proveedor de servicios" };
      case "/Residuos/CatAreaProc":
        return { icon: FaCogs, titulo: "Áreas y procesos" };
      case "/Residuos/CatResiduosCaract":
        return { icon: FaCogs, titulo: "Residuo y Características" };
      case "/Residuos/residuosBI":
        return { icon: FaChartBar, titulo: "Análisis residuos" };
        /* ************************************************************************************************************************************** */
      /* Prevsis */
      case "/pSeguridad/CatDpto":
        return {icon : FaCogs, titulo: "Departamento"}
        
      case "/pSeguridad/CatCausa":
        return{ icon : FaCogs, titulo : "Causa"}

      case "/pSeguridad/CatPartesCuerpo":
        return{icon: FaCogs, titulo: "Cuerpo"}

      case "/pSeguridad/CatEquipo":
        return { icon: FaCogs, titulo: "Equipo" };

      case "/pSeguridad/ClasificacionIncidente":
        return { icon: FaCogs, titulo: "Clasificación de Incidentes" };

      case "/pSeguridad/CatTipoAccidenteVehicular":
        return { icon: FaCogs, titulo: "Tipo de Accidente Vehicular" };

      case "/pSeguridad/PSPage":
        return { icon: FaLock, titulo: "Gestión de Incidentes" }; 

      case "/pSeguridad/CatPcrc":
        return { icon: FaCogs, titulo: "Pcrc" }; 

      case "/pSeguridad/CatTipoAcc":
        return { icon: FaCogs, titulo: "Tipo de acciente" };
      {/* ************************************************************************************************************************************** */}                        
      {/* Recursos Humanos */} 
      case "/Rh/AltaUsr":
        return { icon: FaUserPlus, titulo: "Formato de alta"};
      case "/FormatoSalidaPApp":
        return { icon: FaFileExport, titulo: "Formato de salida" };
      case "/Rh/CargaHeadcount":
        return { icon: FaFileExport, titulo: "Carga de HeadCount" };
      {/* ************************************************************************************************************************************** */}                        
      {/* TIO'S */} 
      case "/Ti/AsignarCorreo":
        return { icon: FaAddressCard, titulo: "Asignar Correo TI"};
      case "/Ti/AccessNetwork":
        return{ icon: TbNetwork, titulo: "Access Network"};
      case "/Ti/Aprobadores":
        return{ icon: FaUser, titulo: "Aprobadores"};
      case "/Ti/Sistema":
        return{ icon: FaBuffer, titulo: "Sistema"};
      case "/Ti/Equipo":
        return{ icon: FaLaptop, titulo: "Equipo"};
      /* ************************************************************************************************************************************** */
      {/* PM KPIs */} 
      case "/Pm/KPIs":
        return { icon: FaChartLine, titulo: "KPIs" };
      //*PM ANALISIS DE ORDENES DE TRABAJO
      case "/Pm/OrdenesT":
        return { icon: FaSync, titulo: "Carga de Ordenes de Trabajo" };
      /* ************************************************************************************************************************************** */
      {/* Servicio Medico */} 
      case "/ServicioMedicoPApp":
        return { icon: FaUserMd, titulo: "MediApp" };
      case "/CatalogoDiagnosticosPApp":
        return { icon: FaNotesMedical, titulo: "Catálogo Diagnósticos" };
      case "/GestionRegistrosPApp":
        return { icon: FaCogs, titulo: "Gestión de Registros" };         
      case "/ServicioMedicoPBi":
        return { icon: FaChartBar, titulo: "Informe" };
      case "/ConcentradoServicioMedicoPBi":
        return { icon: FaTable, titulo: "Panel Integral" };
      {/* Catalogo Puestos */} 
      case "/Sm/CatPuesto":
        return { icon: FaCogs, titulo: "Gestión de Puestos" };
      /********/
      //Reporte de Atención Captura
      case "/Sm/ReporteA":
        return { icon: FaHandHoldingHeart, titulo: "Reporte de Atención" };
      //Reporte de Atención Tabla
      case "/Sm/ReporteAtbl":
        return { icon: FaHandHoldingHeart, titulo: "Reporte de Atención" };

      //Reporte de capacitacion FaUserMd /Sm/ReporteCap
      case "/Sm/ReporteCap":
        return { icon: FaUserMd, titulo: "Reporte de Capacitación" };
      //Tabla
      case "/Sm/ReporteCaptbl":
        return { icon: FaUserMd, titulo: "Reporte de Capacitación" };

      //Reporte de Inspección FaSearch /Sm/ReporteI
      case "/Sm/ReporteI":
        return { icon: FaSearch, titulo: "Reporte de Inspección" };
      //Tabla
       case "/Sm/ReporteItbl":
        return { icon: FaSearch, titulo: "Reporte de Inspección" };

      //Alcoholimetría Cualitativa FaVials /Sm/ReporteAlc
      case "/Sm/ReporteAlc":
        return { icon: FaVials, titulo: "Reporte de Alcoholimetría Cualitativa" };
      //Reporte de Alcoholímetria Cualitativa Tabla
       case "/Sm/ReporteAlctbl":
        return { icon: FaVials, titulo: "Reporte de Alcoholimetría Cualitativa" };

      //Antidoping
      case "/Sm/ReporteAnt":
        return { icon: FaVial, titulo: "Reporte de Antidoping" };

      //Reporte de Antidoping
       case "/Sm/ReporteAnttbl":
        return { icon: FaVial, titulo: "Reporte de Antidoping" };

        
      /*******REPORTES POWERBI******/
      //Informe Semanal
      case "/Sm/InformePB":
        return { icon: FaClipboardList, titulo: "Informe" };
      //Dashboard
      case "/Sm/Dashboard":
        return { icon: FaChartBar, titulo: "Dashboard" };
        
      /* ************************************************************************************************************************************** */
      {/* Dstos de planta */} 
      case "/Dpl/ReportePBi":
        return { icon: LiaIndustrySolid, titulo: "Terronera Plant Data" };
      case "/Dpl/BTrituracion":
        return { icon: MdPrecisionManufacturing, titulo: "1- Trituración" };
      case "/Dpl/BMolienda":
        return { icon: FaCogs, titulo: "2- Molienda" };
      case "/Dpl/BFlotacion":
        return { icon: FaDrumSteelpan, titulo: "3- Flotación" };
      case "/Dpl/BReactivo":
        return { icon: LiaCogSolid, titulo: "4- Reactivos" };
      case "/Dpl/BEspesamiento":
        return { icon: MdFactory, titulo: "5- Espesamiento" };
      ///Dpl/Indicadores
      case "/Dpl/IndicadoresD":
        return { icon: FaChartBar, titulo: "Reporte Diario"}

      /* ************************************************************************************************************************************** */
      {/* Vacation */}
      case "/Vacation":
        return { icon: FaPlane, titulo: "Vacation" };
      
      case "/Vc/GrantedD":
        return { icon: FaCogs, titulo: "Granted Days" };

      case "/Vc/Days":
        return { icon: FaCogs, titulo: "Non-working days" };
      case "/Vc/HdEmployee":
        return { icon: FaUsers, titulo: "Headcount Employee" };
      case "/VacationAdmin":
        return { icon: FaAddressCard, titulo: "Vacation Admin" };
        
      //RETURN
      default:
        return { icon: null, titulo: ruta };
    }
  };

  const permisosAgrupados = obtenerPermisosPorSeccion();
  return (
    <div className="flex flex-col justify-start px-5 pt-1 pb-5">
      <h1
        className="text-2xl sm:text-3xl font-bold mt-0"
        style={{ color: "#7b2f3d" }}
      >
        Bienvenido {user.name || user.username}
      </h1>

      {/* Cards agrupadas por sección */}      
      <div className="w-full mt-5 flex flex-col gap-10">
        {Object.entries(permisosAgrupados).map(([seccion, items]) => (
          <div key={seccion}>
            <h2 className="text-lg font-semibold text-[#7b2f3d] mb-1 px-2">{seccion}</h2>
            <hr className="border-t border-gray-300 mb-4" />
            <div className="flex flex-wrap justify-start gap-6 px-2">
              {[...items]
                .map(p => ({ ...p, ...getInfoRuta(p.pagina) }))
                .filter(p => !!p.icon)
                .sort((a, b) => a.titulo.localeCompare(b.titulo))
                .map(({ pagina, icon: Icon, titulo }) => {
                  if (pagina === "/PaginaContratos" && puedeVerContratos) {
                    return <CardContratos key={pagina} />;
                  }

                  return (
                    <Card
                      key={pagina}
                      id={`card-${pagina.replace(/\//g, "-")}`}
                      icon={Icon}
                      title={titulo}
                      route={pagina}
                    />
                  );
                })
              }
            </div>
          </div>
        ))}
      </div>      

    </div>
  );
}

export default HomePage;