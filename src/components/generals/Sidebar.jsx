import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import {
  FaSignOutAlt, FaHome, FaFileAlt, FaChartBar, FaThLarge,
  FaChartLine, FaFolderOpen, FaUnlock, FaFileSignature,
  FaWeight, FaRecycle, FaCogs, FaChevronDown, FaChevronUp, FaRegCircle,
  FaTable, FaUserMd, FaNotesMedical, FaPeopleCarry, FaHandHoldingHeart,
  FaLock, FaSearch, FaVials, FaCog, FaDrumSteelpan, FaSync, FaFileExport, FaUserPlus,
  FaPlane, FaClipboardList,
  FaUsers, FaAddressCard, FaUser,
  FaBuffer,
  FaLaptop
} from "react-icons/fa";
import { FaVial } from "react-icons/fa6";
import { LiaIndustrySolid, LiaCogSolid } from "react-icons/lia";
import { IoIosPersonAdd } from "react-icons/io";
import { MdOutlineSecurity, MdPrecisionManufacturing, MdFactory } from "react-icons/md";
import { HiOutlineDocumentMagnifyingGlass } from "react-icons/hi2";
import EndeavourSilver from "../../assets/icon.png";
import Velas from "../../assets/icon.png";
import { TbNetwork } from "react-icons/tb";

/* *********************************************************************************************************************************************** */
// Animación para ocultarse o mostrarse etiquetas de páginas 
const SidebarLabel = ({ isOpen, children }) => {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
    } else {
      const timeout = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  if (!visible && !isOpen) return null;

  return (
    <span
      className={`
        ml-2 overflow-hidden whitespace-nowrap
        transition-[opacity,max-width,transform] ease-in-out
        duration-500
        ${isOpen
          ? 'opacity-100 max-w-full translate-x-0 delay-150'
          : 'opacity-0 max-w-0 -translate-x-2 delay-75'}
      `}
    >
      {children}
    </span>
  );
};
/* *********************************************************************************************************************************************** */

function Sidebar({ isOpen, setIsOpen }) {
  const navigate = useNavigate();
  const { instance } = useMsal();
  const [openSubmenu, setOpenSubmenu] = useState(false);

  // Permisos desde sessionStorage
  //* Roles de Seguridad 
  const [puedeVerRolSegurudad, setPuedeVerRolSeguridiadPage] = useState(false);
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
  const [puedeVerSMCatPuesto, setPuedeVerSMCatPuesto] = useState(false);

  //* Power BI
  const [puedeVerAnalisisOpPBi, setPuedeVerAnalisisOpPBi] = useState(false);
  //Servicio Médico
  const [puedeVerServicioMedicoPBi, setPuedeVerServicioMedicoPBi] = useState(false);
  const [puedeVerConcentradoServicioMedicoPBi, setPuedeVerConcentradoServicioMedicoPBi] = useState(false);
  const [puedeVerSMInformeM, setPuedeVerSMInformeM] = useState(false);
  const [puedeVerSMDashboard, setPuedeVerSMDashboard] = useState(false);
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
  //* Recursos Humanos
  /** FORMATO DE ALTA DE EMPLEADOS */
  const [puedeVerFormatoAltaApp, setPuedeVerFormatoAltaApp] = useState(false);
  /** FORMATO DE SALIDA DE EMPLEADOS */
  const [puedeVerFormatoSalidaPApp, setPuedeVerFormatoSalidaPApp] = useState(false);
  /** CARGA DE EMPELADOS */
  const [puedeVerCargaHeadcount, setPuedeVerCargaHeadcount] = useState(false);  
  
  //* TIO'S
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
  //* Datos de planta
  const [puedeVerDplReportePBi, setPuedeVerDplReportePBi] = useState(false);
  const [puedeVerDplBTrituracion, setPuedeVerDplBTrituracion] = useState(false);
  const [puedeVerDplBMolienda, setPuedeVerDplBMolienda] = useState(false);
  const [puedeVerDplBFlotacion, setPuedeVerDplBFlotacion] = useState(false);
  const [puedeVerDplBReactivo, setPuedeVerDplBReactivo] = useState(false);
  const [puedeVerDplBEspesamiento, setPuedeVerDplBEspesamiento] = useState(false);
  //* PowerBi */
  const [puedeVerDplIndicadores, setPuedeVerDplIndicadores ] = useState(false);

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
            //* Roles de Seguridad 
            setPuedeVerRolSeguridiadPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rolseguridadpage" && p.leer));          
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
            //* Servicio Médico
            setPuedeVerServicioMedicoPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/serviciomedicopapp" && p.leer));
            setPuedeVerCatalogoDiagnosticosApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/catalogodiagnosticospapp" && p.leer));
            setPuedeVerGestionRegistrosPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/gestionregistrospapp" && p.leer));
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
            //* Power BI
            setPuedeVerAnalisisOpPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/analisisoppbi" && p.leer));
            //* Servicio Médico
            setPuedeVerServicioMedicoPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/serviciomedicopbi" && p.leer));
            setPuedeVerConcentradoServicioMedicoPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/concentradoserviciomedicopbi" && p.leer));
            setPuedeVerSMInformeM(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/informepb" && p.leer));
            setPuedeVerSMDashboard(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/sm/dashboard" && p.leer));
            //* Gestiòn de vehiculos
            setPuedeVerGvRuta(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/gvrutapage" && p.leer));
            //* Gestiòn de residuos
            setPuedeVerRsResiduo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuospage" && p.leer));
            setPuedeVerRsCatProvServ(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catprovserv" && p.leer));
            setPuedeVerRsCatAreaProc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catareaproc" && p.leer));
            setPuedeVerRsCatResiduosCaract(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/catresiduoscaract" && p.leer));
            setPuedeVerRsPBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/residuos/residuosbi" && p.leer));          
            //* Prevsis
            setPuedeVerCatEquipo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catequipo" && p.leer));            
            setPuedeVerCatTipoAccidente(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/cattipoaccidentevehicular" && p.leer));            
            setPuedeVerCatDpto(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catdpto" && p.leer));
            setPuedeVerCatCuerpo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catpartescuerpo" && p.leer));            
            setPuedeVerCatCausa(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catcausa" && p.leer));
            setPuedeVerClasifiacionIncidente(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/clasificacionincidente" && p.leer));            
            setPuedeVerCatPcrc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/catpcrc" && p.leer));            
            setPuedeVerCatTipoAcc(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/cattipoaccidentevehicular" && p.leer));

            setPuedeVerSeguridadPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/seguridadpage" && p.leer));
            setPuedeVerPSPage(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pseguridad/pspage" && p.leer));     

            //* Recursos Humanos
            setPuedeVerFormatoAltaApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rh/altausr" && p.leer));
            setPuedeVerFormatoSalidaPApp(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/formatosalidapapp" && p.leer));
            setPuedeVerCargaHeadcount(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/rh/cargaheadcount" && p.leer));

            //* TIO's
            setPuedeVerAsignarCorreo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/asignarcorreo" && p.leer));
            setPuedeVerAccessNetwork(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/accessnetwork" && p.leer));
            setPuedeVerAprobadores(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/aprobadores" && p.leer));
            setPuedeVerEquipo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/equipo" && p.leer));
            setPuedeVerSistema(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/ti/sistema" && p.leer));

            //*PM KPIs
            setPuedeVerPmKpis(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pm/kpis" && p.leer));
            //*PM ANALISIS DE ORDENES DE TRABAJO
            setPuedeVerPmOrdenesT(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/pm/ordenest" && p.leer));
            //* Datos de planta
            setPuedeVerDplReportePBi(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/reportepbi" && p.leer));
            setPuedeVerDplBTrituracion(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/btrituracion" && p.leer));
            setPuedeVerDplBMolienda(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/bmolienda" && p.leer));
            setPuedeVerDplBFlotacion(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/bflotacion" && p.leer));
            setPuedeVerDplBReactivo(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/breactivo" && p.leer));
            setPuedeVerDplBEspesamiento(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/breactivo" && p.leer));
            //** PowerBi */
            ///Dpl/Indicadores
            setPuedeVerDplIndicadores(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/dpl/indicadoresd" && p.leer));
      
            //* /Vacation
            setPuedeVerVac(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vacation" && p.leer));
            //* /Vc/CatOt
            setPuedeVerVcCatOt(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/grantedd" && p.leer));
            //* /Vc/CatIn
            setPuedeVerVcCatIn(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/days" && p.leer));
            //* /Vc/HeadCE                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              
            setPuedeVerHeadCE(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vc/hdemployee" && p.leer));
            //* /VacationAdmin
            setPuedeVerVacAdmin(!!permisos.find(p => p.pagina?.trim().toLowerCase() === "/vacationadmin" && p.leer));
          } catch (error) {
        console.error("Error al leer o procesar permisos del sessionStorage:", error);
      }
  };

  useEffect(() => {
    evaluarPermisos();
    const actualizar = () => evaluarPermisos();
    window.addEventListener("permisosActualizados", actualizar);
    return () => window.removeEventListener("permisosActualizados", actualizar);
  }, []);

  const handleLogout = async () => {
    
    // Limpieza local previa al redirect
    sessionStorage.clear();
    localStorage.clear();

    instance.logoutRedirect({
      postLogoutRedirectUri: "/", // o tu URL definida
    });
  };

  const toggleSubmenu = (e) => {
    e.stopPropagation();
    setOpenSubmenu(!openSubmenu);
  };

  const navigateToResiduos = () => {
    //navigate("/ResiduosPage");
    if (window.matchMedia("(max-width: 639px)").matches) setIsOpen(false);
  };

  // Verificar si hay al menos un permiso de residuos para mostrar el grupo
  const mostrarMenuResiduos = puedeVerRsCatProvServ || puedeVerRsCatAreaProc || puedeVerRsCatResiduosCaract;
  const mostrarMenuPrevis =  puedeVerCatClasifiacionIncidente || puedeVerCatEquipo || puedeVerCatTipoAccidente || puedeVerCatCuerpo || puedeVerCatCausa || puedeVerCatDpto || puedeVerCatPcrc;

  return (
    <aside className={`
      fixed top-0 left-0 z-50 h-full
      bg-white shadow-md flex flex-col
      transition-all duration-500 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      sm:translate-x-0 sm:static
      ${isOpen ? 'w-64' : 'w-20 sm:w-20'}
      min-w-[5rem]
    `}>
      {/* === ENCABEZADO CON LOGO === */}
      <div className="p-4 flex justify-center items-start overflow-hidden">
        <img
          src={isOpen ? EndeavourSilver : Velas}
          alt="Logo"
          className={`transition-all duration-300 ease-in-out ${
            isOpen ? 'max-w-[130px] h-auto' : 'w-10 h-10 object-contain'
          }`}
        />
      </div>

      {isOpen && <hr className="border-t border-[#7b2f3d] opacity-50" />}

      {/* === CUERPO CON SCROLL === */}
      <div className="flex-1 overflow-y-auto px-4">
        <nav className="mt-2 pr-1">
          <ul className="flex flex-col gap-px">            
            {              
            [              
              { cond: true, icon: <FaHome className="text-base" />, text: "Inicio", path: "/HomePage" },
              { cond: puedeVerRolSegurudad, icon: <MdOutlineSecurity className="text-base" />, text: "Rol seguridad", path: "/RolSeguridadPage" },
              { cond: puedeVerContratos, icon: <FaFileAlt className="text-base" />, text: "Contratos", path: "/PaginaContratos" },
              { cond: puedeVerAvances, icon: <FaChartLine className="text-base" />, text: "Estimaciones", path: "/AvancesPage" },
              { cond: puedeVerAdministracion, icon: <FaFolderOpen className="text-base" />, text: "Administrador", path: "/AdministradorContrato" },
              { cond: puedeVerAdministracionAvance, icon: <HiOutlineDocumentMagnifyingGlass className="text-base" />, text: "Estimaciones", path: "/AdministradorAvance" },
              { cond: puedeVerDatosOpPApp, icon: <FaThLarge className="text-base" />, text: "Datos de operación", path: "/DatosOpPApp" },
              { cond: puedeVerLiberarRegistrosPApp, icon: <FaUnlock className="text-base" />, text: "Liberar registros", path: "/LiberarRegistrosPApp" },

              { cond: puedeVerFormatoAltaApp, icon: <FaUserPlus className="text-base" />, text: "Formato de alta", path: "/Rh/AltaUsr" },
              { cond: puedeVerFormatoSalidaPApp, icon: <FaFileExport className="text-base" />, text: "Formato de salida", path: "/FormatoSalidaPApp" },

              { cond: puedeVerAsignarCorreo, icon: <FaAddressCard className="text-base" />, text: "Asignar correo TI", path: "/Ti/AsignarCorreo" },
              { cond: puedeVerAccessNetwork, icon: <TbNetwork className="text-base" />, text: "Access Network", path: "/Ti/AccessNetwork" },
              { cond: puedeVerAprobadores, icon: <FaUser className="text-base" />, text: "Aprobadores", path: "/Ti/Aprobadores" },
              { cond: puedeVerEquipo, icon: <FaLaptop className="text-base" />, text: "Equipo", path: "/Ti/Equipo" },
              { cond: puedeVerSistema, icon: <FaBuffer className="text-base" />, text: "Sistema", path: "/Ti/Sistema" },

              { cond: puedeVerBasculaOpPApp, icon: <FaWeight className="text-base" />, text: "Bascula", path: "/BasculaOpPApp" },
              { cond: puedeVerAnalisisOpPBi, icon: <FaChartBar className="text-base" />, text: "Análisis de operación", path: "/AnalisisOpPBi" },
              { cond: puedeVerGvRuta, icon: <FaFileSignature className="text-base" />, text: "Gestión de viajes", path: "/GvRutaPage" },
              { cond: puedeVerRsResiduo, icon: <FaRecycle className="text-base" />, text: "Gestión de Residuos", path: "/ResiduosPage" },
              { cond: puedeVerRsPBi, icon: <FaRecycle className="text-base" />, text: "Análisis residuos", path: "/Residuos/residuosBI" },              
              { cond: puedeVerServicioMedicoPApp, icon: <FaUserMd className="text-base" />, text: "MediApp", path: "/ServicioMedicoPApp" },
              { cond: puedeVerServicioMedicoPBi, icon: <FaChartBar className="text-base" />, text: "Informe", path: "/ServicioMedicoPBi" },
              { cond: puedeVerConcentradoServicioMedicoPBi, icon: <FaTable className="text-base" />, text: "Panel Integral", path: "/ConcentradoServicioMedicoPBi" },
              { cond: puedeVerCatalogoDiagnosticosPApp, icon: <FaNotesMedical className="text-base" />, text: "Catálogo de Diagnósticos", path: "/CatalogoDiagnosticosPApp" },
              
              { cond: puedeVerSMReporteA, icon: <FaHandHoldingHeart className="text-base" />, text: "Reporte de Atención", path: "/Sm/ReporteA"}, 
              { cond: puedeVerSMReporteAtbl, icon: <FaHandHoldingHeart className="text-base" />, text: "Reporte de Atención", path: "/Sm/ReporteAtbl"}, 
              { cond: puedeVerSMReporteI, icon: <FaSearch className="text-base" />, text: "Reporte de Inspeccion", path: "/Sm/ReporteI"}, 
              { cond: puedeVerSMReporteItbl, icon: <FaSearch className="text-base" />, text: "Reporte de Inspeccion", path: "/Sm/ReporteItbl"}, 
              { cond: puedeVerSMReporteCap, icon: <FaUserMd className="text-base" />, text: "Reporte de Capacitación", path: "/Sm/ReporteCap"}, 
              { cond: puedeVerSMReporteCtbl, icon: <FaUserMd className="text-base" />, text: "Reporte de Capacitación", path: "/sm/reportecaptbl"}, 
              { cond: puedeVerSMReporteAlc, icon: <FaVials className="text-base" />, text: "Reporte de Alcoholimetría", path: "/Sm/ReporteAlc"},
              { cond: puedeVerSMReporteAlcTbl, icon: <FaVials className="text-base" />, text: "Reporte de Alcoholimetría", path: "/Sm/ReporteAlctbl"},
              { cond: puedeVerSMReporteAnt, icon: <FaVial className="text-base" />, text: "Reporte de Antidoping", path: "/Sm/ReporteAnt"},
              { cond: puedeVerSMReporteAntTbl, icon: <FaVial className="text-base" />, text: "Reporte de Antidoping", path: "/Sm/ReporteAnttbl"},
              { cond: puedeVerSMCatPuesto, icon: <FaCogs className="text-base" />, text: "Gestión de Puestos", path: "/Sm/CatPuesto"}, 
              { cond: puedeVerSMInformeM, icon: <FaClipboardList className="text-base" />, text: "Informe", path: "/Sm/InformePB"}, 
              { cond: puedeVerSMDashboard, icon: <FaChartBar className="text-base" />, text: "Dashboard", path: "/Sm/Dashboard"}, 


              { cond: puedeVerCargaHeadcount, icon: <IoIosPersonAdd className="text-base" />, text: "Carga Headcount", path: "/Rh/CargaHeadcount" },     
              { cond: puedeVerPmKpis, icon: <FaChartLine className="text-base" />, text: "Reporte Mantenimiento", path: "/Pm/KPIs"},
              { cond: puedeVerPmOrdenesT, icon: <FaSync className="text-base" />, text: "Carga Ordenes de Trabajo", path: "/Pm/OrdenesT"},
              { cond: puedeVerPSPage, icon: <FaLock className="text-base" />, text: "Gestión de Incidentes", path: "/pSeguridad/PSPage"},     
              { cond: puedeVerDplReportePBi, icon: <LiaIndustrySolid className="text-base" />, text: "Terronera Plant Data", path: "/Dpl/ReportePBi"},
              { cond: puedeVerDplBTrituracion, icon: <MdPrecisionManufacturing className="text-base" />, text: "Bitacora de Trituración", path: "/Dpl/BTrituracion"},
              { cond: puedeVerDplBMolienda, icon: <FaCogs className="text-base" />, text: "Bitacora de Molienda", path: "/Dpl/BMolienda"},
              { cond: puedeVerDplBFlotacion, icon: <FaDrumSteelpan className="text-base" />, text: "Bitacora de Flotación", path: "/Dpl/BFlotacion"},
              { cond: puedeVerDplBReactivo, icon: <LiaCogSolid className="text-base" />, text: "Bitacora de Reativos", path: "/Dpl/BReactivo"},
              { cond: puedeVerDplBEspesamiento, icon: <MdFactory className="text-base" />, text: "Bitacora de Espesamiento", path: "/Dpl/BEspesamiento"},
              { cond: puedeVerDplIndicadores, icon: <FaChartBar className="text-base" />, text: "Indicadores Diarios", path: "/Dpl/IndicadoresD"},

              { cond: puedeVerVac, icon: <FaPlane className="text-base" />, text: "Vacation", path: "/vacation"},
              { cond: puedeVerVacAdmin, icon: <FaAddressCard className="text-base" />, text: "Vacation Admin", path: "/vacationadmin"},
              { cond: puedeVerVcCatOt, icon: <FaCogs className="text-base" />, text: "Granted Days", path: "/vc/grantedd"},
              { cond: puedeVerVcCatIn, icon: <FaCogs className="text-base" />, text: "Non-working days", path: "/vc/days"},
              { cond: puedeVerHeadCE, icon: <FaUsers className="text-base" />, text: "Headcount Employee", path: "/vc/hdemployee"},

            ].filter(item => item.cond)
            .map(({ icon, text, path }, i) => (
              <li key={`main-${i}`}>
                <div title={!isOpen ? text : undefined}>
                  <button
                    onClick={() => {
                      navigate(path);
                      if (window.matchMedia("(max-width: 639px)").matches) setIsOpen(false);
                    }}
                    className="w-full flex items-center justify-start gap-0 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
                  >
                    <div className="w-6 h-6 flex items-center justify-center">{icon}</div>
                    <SidebarLabel isOpen={isOpen}>{text}</SidebarLabel>
                  </button>
                </div>
              </li>
            ))}

            {/* Menú de Gestión de Residuos (multinivel) */}
            {mostrarMenuResiduos && (
              <li>
                {/* Botón principal del submenú */}
                <div title={!isOpen ? "Catálogo" : undefined}>
                  <button
                    onClick={toggleSubmenu}
                    className="w-full flex items-center justify-between gap-0 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
                  >
                    <div className="flex items-center">
                      <div className="w-6 h-6 flex items-center justify-center">
                        <FaCogs className="text-base" />
                      </div>
                      <SidebarLabel isOpen={isOpen}>Catálogo</SidebarLabel>
                    </div>
                    {isOpen && (
                      <div
                        className="w-4 h-4 flex items-center justify-center"
                        onClick={toggleSubmenu}
                      >
                        {openSubmenu ? (
                          <FaChevronUp className="text-xs" />
                        ) : (
                          <FaChevronDown className="text-xs" />
                        )}
                      </div>
                    )}
                  </button>
                </div>

                {/* Submenú animado */}
                <ul
                  className={`ml-6 pl-2 border-l-2 border-gray-200 overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? (openSubmenu ? 'submenu-enter-active' : 'submenu-exit-active') : 'hidden'}
                  `}
                >
                  {[
                    {
                      cond: puedeVerRsCatProvServ,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Proveedor de servicios",
                      path: "/Residuos/CatProvServ",
                    },
                    {
                      cond: puedeVerRsCatAreaProc,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Áreas y Procesos",
                      path: "/Residuos/CatAreaProc",
                    },
                    {
                      cond: puedeVerRsCatResiduosCaract,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Residuos y Características",
                      path: "/Residuos/CatResiduosCaract",
                    },
                  
                  ]
                    .filter((item) => item.cond)
                    .map(({ icon, text, path }, i) => (
                      <li key={`sub-${i}`}>
                        <button
                          onClick={() => {
                            navigate(path);
                            if (window.matchMedia("(max-width: 639px)").matches) setIsOpen(false);
                          }}
                          className="w-full flex items-center justify-start gap-2 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
                        >
                          <div className="w-4 h-4 flex items-center justify-center">{icon}</div>
                          <span className="text-xs">{text}</span>
                        </button>
                      </li>
                    ))}
                </ul>
              </li>
            )}

            {/* Menú de Gestión de Incidentes (multinivel) */}
            {mostrarMenuPrevis && (
              <li>
                {/* Botón principal del submenú */}
                <div title={!isOpen ? "Catálogo" : undefined}>
                  <button
                    onClick={toggleSubmenu}
                    className="w-full flex items-center justify-between gap-0 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
                  >
                    <div className="flex items-center">
                      <div className="w-6 h-6 flex items-center justify-center">
                        <FaCogs className="text-base" />
                      </div>
                      <SidebarLabel isOpen={isOpen}>Catálogo</SidebarLabel>
                    </div>
                    {isOpen && (
                      <div
                        className="w-4 h-4 flex items-center justify-center"
                        onClick={toggleSubmenu}
                      >
                        {openSubmenu ? (
                          <FaChevronUp className="text-xs" />
                        ) : (
                          <FaChevronDown className="text-xs" />
                        )}
                      </div>
                    )}
                  </button>
                </div>

                {/* Submenú animado */}
                <ul
                  className={`ml-6 pl-2 border-l-2 border-gray-200 overflow-hidden transition-all duration-300 ease-in-out
                    ${isOpen ? (openSubmenu ? 'submenu-enter-active' : 'submenu-exit-active') : 'hidden'}
                  `}
                >
                  {[
                    {
                      cond: puedeVerCatEquipo,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Equipo",
                      path: "/pseguridad/catequipo",
                    },
                    {
                      cond: puedeVerCatTipoAccidente,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Tipo Accidente Vehicular",
                      path: "/pseguridad/cattipoaccidentevehicular ",
                    },
                    {
                      cond: puedeVerCatClasifiacionIncidente,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Clasificación Incidente",
                      path: "/pseguridad/clasificacionincidente",
                    },
                    {
                      cond: puedeVerCatCausa,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Causa",
                      path: "/pseguridad/catcausa",
                    },
                    {
                      cond: puedeVerCatCuerpo,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Partes del cuerpo",
                      path: "/pseguridad/catpartescuerpo",
                    },
                    {
                      cond: puedeVerCatDpto,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Departamento",
                      path: "/pSeguridad/catdpto",
                    },
                    {
                      cond: puedeVerCatPcrc,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "PCRC",
                      path: "/pseguridad/catpcrc",
                    },
                    {
                      cond: puedeVerCatTipoAcc,
                      icon: <FaRegCircle className="text-xs" />,
                      text: "Accidente Vehicular",
                      path: "/pseguridad/cattipoaccidentevehicular ",
                    },
                  ]
                    .filter((item) => item.cond)
                    .map(({ icon, text, path }, i) => (
                      <li key={`sub-${i}`}>
                        <button
                          onClick={() => {
                            navigate(path);
                            if (window.matchMedia("(max-width: 639px)").matches) setIsOpen(false);
                          }}
                          className="w-full flex items-center justify-start gap-2 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
                        >
                          <div className="w-4 h-4 flex items-center justify-center">{icon}</div>
                          <span className="text-xs">{text}</span>
                        </button>
                      </li>
                    ))}
                </ul>
              </li>
            )}

            

          </ul>
        </nav>
      </div>

      {/* === PIE FIJO === */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-start gap-0 p-2 rounded text-slate-600 hover:bg-[#b32b36] hover:text-white text-sm"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <FaSignOutAlt className="text-base" />
          </div>
          <SidebarLabel isOpen={isOpen}>Cerrar sesión</SidebarLabel>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;