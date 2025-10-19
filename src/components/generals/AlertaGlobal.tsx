import React, { createContext, useContext, useState, ReactNode } from "react";
import { createPortal } from "react-dom";
import { FiCheckCircle, FiXCircle, FiAlertCircle } from "react-icons/fi";

type AlertaTipo = "success" | "error" | "warning" | null;

interface AlertaContextProps {
  mostrarAlerta: (mensaje: string, tipo: AlertaTipo) => void;
}

const AlertaContext = createContext<AlertaContextProps | undefined>(undefined);

export const useAlerta = () => {
  const context = useContext(AlertaContext);
  if (!context) throw new Error("useAlerta debe usarse dentro de AlertaProvider");
  return context;
};

// Portal hacia <body> para evitar stacking contexts y problemas con modales
const Portal = ({ children }: { children: ReactNode }) =>
  typeof document !== "undefined" ? createPortal(children, document.body) : null;

export const AlertaProvider = ({ children }: { children: ReactNode }) => {
  const [mensaje, setMensaje] = useState("");
  const [tipo, setTipo] = useState<AlertaTipo>(null);
  const [visible, setVisible] = useState(false);

  const mostrarAlerta = (msg: string, tipoAlerta: AlertaTipo) => {
    setMensaje(msg);
    setTipo(tipoAlerta);
    setVisible(true);
    setTimeout(() => setVisible(false), 5000); // Auto cierre
  };

  const colorClase =
    tipo === "success" ? "bg-green-600" : tipo === "warning" ? "bg-yellow-600" : "bg-red-600";

  return (
    <AlertaContext.Provider value={{ mostrarAlerta }}>
      {children}

      {visible && (
        <Portal>
          <div
            className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-6 py-4 rounded-md shadow-lg text-white
                        z-[12000] transition-all duration-300 min-w-[320px] max-w-2xl
                        flex items-center justify-between space-x-4 ${colorClase}`}
          >
            <div className="flex items-center gap-3">
              {tipo === "success" ? (
                <FiCheckCircle className="text-xl" />
              ) : (
                <FiAlertCircle className="text-xl" />
              )}
              <span className="text-sm font-medium">{mensaje}</span>
            </div>
            <button
              className="ml-2 hover:opacity-80 transition"
              onClick={() => setVisible(false)}
              aria-label="Cerrar alerta"
            >
              <FiXCircle className="text-xl" />
            </button>
          </div>
        </Portal>
      )}
    </AlertaContext.Provider>
  );
};