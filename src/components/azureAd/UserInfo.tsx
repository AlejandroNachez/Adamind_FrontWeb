import { useEffect, useState } from "react";
import { useMsal } from "@azure/msal-react";
import { scopes } from "../../config/msalConfig";
import React from "react";
import { FaEnvelope, FaBriefcase, FaBuilding, FaUserTie, FaPhone, FaIdBadge } from "react-icons/fa";

const UserInfo = () => {
  const { instance, accounts } = useMsal();
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const account = accounts[0];
        if (!account) return;

        const response = await instance.acquireTokenSilent({
          scopes: scopes.login,
          account,
        });

        const token = response.accessToken;

        const graphResponse = await fetch(
          "https://graph.microsoft.com/v1.0/me?$select=displayName,mail,userPrincipalName,id,mobilePhone,jobTitle,officeLocation",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await graphResponse.json();
        setUserData(data);
      } catch (err) {
        console.error("Error al obtener la información del usuario:", err);
      }
    };

    fetchUserData();
  }, [instance, accounts]);

  if (!userData) {
    return <p className="text-gray-600">Cargando información...</p>;
  }

  return (
    <div className="text-sm text-gray-700 space-y-3 text-left">
      {/* Nombre */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaUserTie className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Nombre</p>
          <p className="font-medium">{userData.displayName}</p>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaEnvelope className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Email</p>
          <p className="font-medium">{userData.mail || userData.userPrincipalName}</p>
        </div>
      </div>

      {/* Usuario */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaIdBadge className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Usuario</p>
          <p className="font-medium">{userData.userPrincipalName}</p>
        </div>
      </div>

      {/* ID */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaIdBadge className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">ID</p>
          <p className="font-medium truncate">{userData.id}</p>
        </div>
      </div>

      {/* Teléfono */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaPhone className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Teléfono</p>
          <p className="font-medium">{userData.mobilePhone || "No disponible"}</p>
        </div>
      </div>

      {/* Puesto */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaBriefcase className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Puesto</p>
          <p className="font-medium">{userData.jobTitle || "No disponible"}</p>
        </div>
      </div>

      {/* Ubicación */}
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50">
        <div className="bg-gray-100 p-2 rounded-full">
          <FaBuilding className="text-[#7B2F3D]" />
        </div>
        <div>
          <p className="text-xs text-gray-500">Ubicación</p>
          <p className="font-medium">{userData.officeLocation || "No definida"}</p>
        </div>
      </div>
    </div>
  );
};

export default UserInfo;
