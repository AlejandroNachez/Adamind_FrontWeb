import { useMsal } from "@azure/msal-react";
import { Navigate, useLocation } from "react-router-dom";

const RutaProtegida = ({ children }) => {
  const { accounts } = useMsal();
  const location = useLocation();

  const tieneCuentas = Array.isArray(accounts) && accounts.length > 0;

  if (!tieneCuentas) {
    if (!localStorage.getItem("rutaPendiente")) {
      localStorage.setItem("rutaPendiente", location.pathname + location.search);
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RutaProtegida;
