import { useMsal } from "@azure/msal-react";
import { Navigate } from "react-router-dom";

const RedireccionSegunSesion = () => {
  const { accounts } = useMsal();

  return accounts.length > 0 ? (
    <Navigate to="/HomePage" replace />
  ) : (
    <Navigate to="/" replace />
  );
};

export default RedireccionSegunSesion;
