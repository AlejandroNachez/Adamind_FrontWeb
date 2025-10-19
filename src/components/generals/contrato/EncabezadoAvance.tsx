import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ModalCargo from "../../detalleAvacesAdministrador/ModalCargo";
import ModalDetalleCargo from "../../detalleAvacesAdministrador/ModalDetalleCargo";
// @ts-ignore: Para evitar error con imágenes si no tienes declarados los tipos
import rarIcon from "../../../assets/rar.png";
import { BsDiagram3 } from "react-icons/bs";
import { FaEye } from "react-icons/fa";
import { FaPlus } from "react-icons/fa";


interface EncabezadoAvanceProps {
  encabezado: {
    id: number;
    contrato: string;
    nombreProveedor: string;
    inPeriodoValidez?: string;
    finPeriodoValidez?: string;
    ubicacion?: string;
    grupoCompras?: string;
    moneda?: string;
    montoTotalAvance?: number;
    amortizacionPropuesta?: number;
    amortizacionEditada?: number;
    nfase?: string;
    factura?: string;
    navances: number;
  };
  pathAnexo?: string;
  descargarArchivoAnexo?: (path: string) => void;
  montoCargos?: number;
  estatusContrato?: number;
  estatusAvance?: string;
  contratoEncabezadoId?: string;

}

const EncabezadoAvance: React.FC<EncabezadoAvanceProps> = ({
  encabezado,
  pathAnexo,
  descargarArchivoAnexo,
  montoCargos,
  estatusContrato,
  estatusAvance,
  contratoEncabezadoId
}) => {
  const [modalCargoVisible, setModalCargoVisible] = useState(false);
  const navigate = useNavigate();
  const [modalDetalleCargoVisible, setModalDetalleCargoVisible] = useState(false);
  const [montoTotalCargos, setMontoTotalCargos] = useState<number>(montoCargos ?? 0);
  const handleActualizarTotalCargos = (nuevoTotal: number) => {
    setMontoTotalCargos(nuevoTotal);
  };

  const obtenerColorBadge = (estatusContrato: any) => {
    switch (estatusContrato) {
      case 1: return "bg-blue-100 text-blue-800";
      case 2: return "bg-green-100 text-green-800";
      case 3: return "bg-red-100 text-red-800";
      case 4: return "bg-gray-300 text-gray-800";
      default: return "bg-yellow-100 text-yellow-800";
    }
  };

  // componente de aprobación de estatus
  const consultarStatusAprobacion = ()=>{
    navigate(
      `/Contrato/FlujoStatus/${contratoEncabezadoId}/${encabezado.navances}`
    );  
  }

  return (
    <div className="w-full min-w-full bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6 mt-2">
      <div className="grid grid-cols-1 md:grid-cols-[40%_40%_20%] gap-y-4 md:gap-x-0 text-sm text-gray-600">
        
        {/* Columna 1 */}
        <div>
          <p className="text-base">
            <span className="font-medium">Contrato:</span> 
            {encabezado?.contrato || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Monto total:</span>{" "}
            ${encabezado?.montoTotalAvance?.toLocaleString() || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Amortización:</span>{" "}
            { encabezado?.amortizacionPropuesta != null && encabezado.amortizacionPropuesta > 0 ? 
                encabezado?.amortizacionEditada != null && encabezado.amortizacionEditada == 1 ? 
                <>
                    <strong>Porcentaje</strong> - ${encabezado.amortizacionPropuesta?.toLocaleString()}
                  </>
                : <>
                    <strong>Monto</strong> - ${encabezado.amortizacionPropuesta?.toLocaleString()}
                </>
              : 
                '$0.00'
            }
          </p>
          <p className="text-base">
            <span className="font-medium">Fase:</span>{" "}            
            {encabezado?.nfase ?? "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Factura:</span>{" "}
            <strong>            
              {encabezado?.factura === '0'
                ? "Sin enviar"
                : encabezado?.factura === '1'
                ? "Enviada"
                : "N/A"}
            </strong>
          </p>
          <p
            className="text-base font-bold text-[#7b2f3d] flex items-center gap-2 cursor-pointer hover:underline"
            onClick={() => setModalDetalleCargoVisible(true)}
            title="Ver detalle de cargos"
          >
            <FaEye className="text-[#7b2f3d] text-2xl" />
            <span>Cargos:</span>{" "}
            ${montoTotalCargos.toLocaleString("es-MX", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
          {/*<p className="text-base">
            <span className="font-medium">Proveedor:</span> {encabezado?.nombreProveedor || "N/A"}
          </p>*/}
          {/*<p className="text-base">
            <span className="font-medium">Fecha inicio periodo:</span> {encabezado?.inPeriodoValidez || "N/A"}
          </p>*/}
          {/*<p className="text-base">
            <span className="font-medium">Fecha fin periodo:</span> {encabezado?.finPeriodoValidez || "N/A"}
          </p>*/}
        </div>

       

        {/* Columna 3 – Anexo + Botón */}
        {/* Columna 3 – Anexo + Botón */}
        <div className="w-full flex justify-start items-center">
          <div className="flex flex-col items-center justify-center gap-0.5">
            {pathAnexo && descargarArchivoAnexo && (
              <div className="flex flex-col items-center">
                <span className="text-base text-gray-600">
                  <strong>Anexo</strong>
                </span>
                <img
                  src={rarIcon}
                  alt="Archivo Anexo"
                  title="Descargar archivo anexo"
                  className="w-10 h-10 cursor-pointer hover:scale-105 transition-transform duration-150"
                  onClick={() => descargarArchivoAnexo(pathAnexo)}
                />
              </div>
            )}

            {/* Botón "Agregar cargo" */}
            {estatusContrato !== 4 && ( 
            <button
              className="bg-[#7b2f3d] hover:bg-[#5c222d] text-white text-sm px-4 py-2 rounded flex items-center gap-2"
              onClick={() => setModalCargoVisible(true)}
            >
              <FaPlus />
              Agregar cargo
            </button>
            )}
          </div>
        </div>



          {/* Columna 2 */}
          <div className="w-full h-full flex justify-center items-center">
            <div className="flex flex-col items-center space-y-2">
              <span className={`px-5 py-2.5 rounded-full text-[13px] font-extrabold min-w-[140px] text-center ${obtenerColorBadge(estatusContrato)}`}>
                {estatusAvance}
              </span>

              <button
                onClick={consultarStatusAprobacion} 
                className="flex items-center gap-2 bg-blue-700 text-white px-4 py-2 rounded-md hover:bg-blue-800"
              >
                <BsDiagram3 /> Flujo de apobación
              </button>
            </div>
          </div>

              
      </div>
      <ModalCargo
        visible={modalCargoVisible}
        idEncabezadoAvance={encabezado?.id ?? 0}
        onClose={() => setModalCargoVisible(false)}
        onExito={(nuevoMonto) => {
          setMontoTotalCargos(prev => prev + nuevoMonto); // ✅ suma el nuevo monto al total mostrado
        }}
      />

      <ModalDetalleCargo
        visible={modalDetalleCargoVisible}
        idEncabezadoAvance={encabezado?.id ?? 0}
        onClose={() => setModalDetalleCargoVisible(false)}
        onExito={handleActualizarTotalCargos}
      />
    </div>

    
  );
};

export default EncabezadoAvance;
