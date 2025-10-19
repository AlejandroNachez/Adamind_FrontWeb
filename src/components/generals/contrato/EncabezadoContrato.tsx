import React from "react";

export interface EncabezadoContratoProps {
  encabezado: {
    contrato: string;
    nombreProveedor: string;
    inPeriodoValidez?: string;
    finPeriodoValidez?: string;
    ubicacion?: string;
    grupoCompras?: string;
    moneda?: string;
    montoTotal?: number;
    valorPendienteTotal?: number;    
    claseDocumentoCompras: string | undefined,
    idProveedor?: number;
  };
}

const EncabezadoContrato: React.FC<EncabezadoContratoProps> = ({ encabezado }) => {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
        {/* Columna 1 */}
        <div>
          <p className="text-base">
            <span className="font-medium">Contrato:</span> {encabezado?.contrato || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Proveedor:</span> {encabezado?.nombreProveedor || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Fecha inicio periodo:</span> {encabezado?.inPeriodoValidez || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Fecha fin periodo:</span> {encabezado?.finPeriodoValidez || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Ubicación:</span> {encabezado?.ubicacion || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Grupo compras:</span> {encabezado?.grupoCompras || "N/A"}
          </p>
        </div>
        {/* Columna 2 */}
        <div>
          <p className="text-base">
            <span className="font-medium">Moneda:</span> {encabezado?.moneda || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Monto Total:</span> ${encabezado?.montoTotal?.toLocaleString() || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Monto Pendiente:</span> ${encabezado?.valorPendienteTotal?.toLocaleString() || "N/A"}
          </p>
          <p className="text-base">
            <span className="font-medium">Tipo contrato:</span> {encabezado?.claseDocumentoCompras?.toLocaleString() || "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EncabezadoContrato;