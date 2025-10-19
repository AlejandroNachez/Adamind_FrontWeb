export const getPageTitle = (path) => {

  /* ************************************************************************************* */
  // Rutas dinamcas
   /* ************************************************************************************ */
    /* Modulos de contratos */
    // Rol Proveedor  
  if (path.startsWith("/Contrato/")) {
    return "Detalle de Contrato";
  }

  //Edicion de Reporte de Atención 
    if (path.startsWith("/Sm/ReporteA/")) {
      return "Reporte de Atención - Edición ";
    }

    //Edicion de Reporte de Alcoholímetria 
    if (path.startsWith("/Sm/ReporteAlc/")) {
      return "Reporte de Alcoholímetria Cualitativa - Edición ";
    }

    //Edicion de Reporte de Inspeción 
    if (path.startsWith("/Sm/ReporteI/")) {
      return "Reporte de Inspección - Edición ";
    }

    //Edicion de Reporte de Atención 
    if (path.startsWith("/Sm/ReporteCap/")) {
      return "Reporte de Capacitación - Edición ";
    }

  // Ejemplo de rutas dinamicas
  /*if (path.startsWith("/Reporte/")) {
    return "Reporte Detallado";
  }*/
  /* ************************************************************************************* */
  switch (path) {
    case "/":
    case "/HomePage":
      return "Inicio";
    /* *********************************************************************************** */
    {/* Rol de seguridad */}
    case "/RolSeguridadPage":
      return "Rol de seguridad de usuarios"
    /* *********************************************************************************** */
    /* Modulos de contratos */
    // Rol Proveedor
    case "/PaginaContratos":
      return "Contratos";
  
    case "/AvancesPage":
        return "Consulta de Estimaciones";

    case "/HistorialAvances":
        return "Historial de Estimaciones de Contratos";

    // Rol administrador
    case "/AdministradorContrato":
        return "Administrador de Contratos";

    case "/AdmiEncabezadoContrato":
        return "Configuración de Contrato";
      
    case "/AdministradorAvance":
        return "Consulta de Estimaciones";
        
    case "/AdminAvance":
      return "Detalle de Estimaciones";

    /* *********************************************************************************** */
    // Power App
    case "/DatosOpPApp":
      return "Datos de operación";          

    case "/LiberarRegistrosPApp":
        return "Liberar Registros";    

    case "/BasculaOpPApp":
        return "Bascula ";
    
    case "/ServicioMedicoPApp":
        return "Servicio Médico";

    case "/CatalogoDiagnosticosPApp":
        return "Catálogo de Diagnósticos";
    
    case "/GestionRegistrosPApp":
        return "Gestión de Registros";
    
    /* *********************************************************************************** */
    // Power BI
    case "/AnalisisOpPBi":
      return "Análisis de operación";

    case "/ServicioMedicoPBi":
      return "Informe Servicio Médico";

    case "/ConcentradoServicioMedicoPBi":
      return "Panel Integral de Salud y Seguridad";
    /* *********************************************************************************** */
    // Modulo Propuesto QR
    case "/GvRutaPage":
        return "Gestión de viajes";
    /* *********************************************************************************** */
    // Gestión de Residuos Peligrosos
    case "/ResiduosPage":
      return "Gestión de Residuos Peligrosos";

    case "/Residuos/CatProvServ":
      return "Cat - Proveedor de servicios";

    case "/Residuos/CatAreaProc":
      return "CAT - Areas Proceso";

    case "/Residuos/CatResiduosCaract":
      return "CAT - Residuos-Características";

    case "/Residuos/residuosBI":
      return "Analisis PowerBI residuos"
    /* *********************************************************************************** */
    // Catalogos Prevsis
    case "/pSeguridad/CatEquipo":
      return "Equipo";
    
    case "/pSeguridad/CatTipoAccidenteVehicular":
      return "Tipo Accidente Vehicular";

    case "/pSeguridad/ClasificacionIncidente":
      return "Clasificación Incidente";        

    case "/pSeguridad/CatCausa":
      return "Gestión de Causas";

    case "/pSeguridad/CatPartesCuerpo":
      return "Gestión de Partes del Cuerpo";

    case "/pSeguridad/CatDpto":
      return "Gestión de Departamento";

    case "/pSeguridad/CatPcrc":
      return "Gestión de PCRC";

    case "/pSeguridad/CatTipoAcc":
      return "Gestión de tipo de accidente";

    case "/pSeguridad/SeguridadPage":
      return "Gestión de Incidentes";
    
    case "/pSeguridad/PSPage":
      return "Gestión de Incidentes";
    /* *********************************************************************************** */
    // RH
    /** FORMATO DE ALTA DE EMPLEADOS */
    case "/Rh/AltaUsr":
      return "Formato Alta de Usuarios";
    /** FORMATO DE SALIDA DE EMPLEADOS */
    case "/FormatoSalidaPApp":
        return "Formato de salida";

    /** CARGA DE EMPLEADOS */
    case "/Rh/CargaHeadcount":
      return "Carga de headcount";
      /* *********************************************************************************** */
    // TIO'S
    /** PowerApp - Asignar correo */
    case "/Ti/AsignarCorreo":
      return "Asignar Correo TI";
    /** PowerApp - Access network */
    case "/Ti/AccessNetwork":
      return "Access Network";
    /** PowerApp - Aprobadores /Ti/Aprobadores*/
    case "/Ti/Aprobadores":
      return "Aprobadores";
    /** PowerApp - Equipo */
    case "/Ti/Equipo":
      return "Equipo";
    /** PowerApp - Sistema */
    case "/Ti/Sistema":
      return "Sistema"  

    {/* ************************************************************************************************************************************** */}
    // PM KPIs
    case "/Pm/KPIs":
      return "Mantenimiento Reporte"
    //*PM ANALISIS DE ORDENES DE TRABAJO
      // /Pm/OrdenesT
    case "/Pm/OrdenesT":
      return "Carga Odenes de Trabajo"
    {/* ************************************************************************************************************************************** */}
    // SERVICIO MEDICO
    {/* Captura Reporte de A */}
    case "/Sm/ReporteA":
      return "Reporte de Atención"
    // Tabla
    case "/Sm/ReporteAtbl":
      return "Reporte de Atención"
      {/* Captura Reporte de Capacitación */}
    case "/Sm/ReporteCap":
      return "Reporte de Capacitación"
      //Tabla
    case "/Sm/ReporteCaptbl":
      return "Reporte de Capacitación"
    
      {/* Captura Reporte de Inspección */}
    case "/Sm/ReporteI":
      return "Reporte de Inspección"
      //Tabla
    case "/Sm/ReporteItbl":
      return "Reporte de Inspección"

      {/* Captura Reporte de Alc */}
    case "/Sm/ReporteAlc":
      return "Reporte de Alcoholimetría Cualitativa"
       // Tabla
    case "/Sm/ReporteAlctbl":
      return "Reporte de Alcoholimetría Cualitativa"

    {/* Catalogo de Puestos */}
    case "/Sm/CatPuesto":
      return "Gestión de Puestos"

    {/* Captura Reporte de Antidoping */}
    case "/Sm/ReporteAnt":
      return "Reporte de Antioping"
    // Tabla
    case "/Sm/ReporteAnttbl":
      return "Reporte de Antioping"

    /*******REPORTES POWERBI******/
      //Informe Semanal
    case "/Sm/InformePB":
      return "Informe"
    //Informe Semanal
    case "/Sm/Dashboard":
      return "Dashboard"
    {/* ************************************************************************************************************************************** */}
    // Datos de planta
    case "/Dpl/ReportePBi":
      return "Terronera Plant Operational Statistics"
    case "/Dpl/BTrituracion":
      return "Bitácora de trituración"
    case "/Dpl/BMolienda":
      return "Bitácora de Molienda"
    case "/Dpl/BFlotacion":
      return "Bitácora de Flotación"
    case "/Dpl/BReactivo":
      return "Bitácora de Reactivos"
      ///Dpl/Indicadores
    case "/Dpl/IndicadoresD":
      return "Indicadores Diarios"
    {/* ************************************************************************************************************************************** */}
    // Vacaciones
    case "/Vacation":
      return "Vacation"

    // CAT - CatVcOtorgadoPage
    case "/Vc/GrantedD":
      return "Granted Days"
    // CAT - CatVcInhabilPage
    case "/Vc/Days":
      return "Non-working days"
    //* /vc/headce
    case "/Vc/HdEmployee":
      return "Headcount Employee"
    //* /VacationAdmin
    case "/VacationAdmin":
      return "HR Leave Summary"
    
    default:
      return "Página no definida";
  }
};

