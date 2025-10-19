import React, { useEffect, useState } from "react";
import { useMsal } from "@azure/msal-react";
import { scopes } from "../../config/msalConfig";
import UserInfo from "./UserInfo";
import { User } from "lucide-react";

const UserPhoto = () => {
  const { instance, accounts } = useMsal();
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [error, setError] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    const fetchUserPhoto = async () => {
      try {
        if (!accounts || accounts.length === 0) return;

        const response = await instance.acquireTokenSilent({
          scopes: scopes.login,
          account: accounts[0],
        });

        const graphResponse = await fetch(
          "https://graph.microsoft.com/v1.0/me/photo/$value",
          {
            headers: {
              Authorization: `Bearer ${response.accessToken}`,
            },
          }
        );

        if (!graphResponse.ok) {
          setError(true);
          return;
        }

        const blob = await graphResponse.blob();
        const url = URL.createObjectURL(blob);
        setPhotoUrl(url);
      } catch (err) {
        console.error("Error al obtener la foto del usuario:", err);
        setError(true);
      }
    };

    fetchUserPhoto();
  }, [instance, accounts]);

  return (
    <>
      {/* Imagen de perfil */}
      <div
        className="w-12 h-12 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
        title="Ver información de usuario"
      >
        {photoUrl && !error ? (
          <img
            src={photoUrl}
            alt="Foto de perfil"
            className="w-full h-full rounded-full object-cover border-2 border-[#7B2F3D] shadow-md"
          />
        ) : (
          <div className="w-full h-full rounded-full bg-gradient-to-br from-[#7B2F3D] to-[#d16d80] flex items-center justify-center text-white">
            <User className="w-6 h-6" />
          </div>
        )}
      </div>

      {/* Modal con estilo EmployeeCard */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
          <div className="relative bg-white shadow-xl rounded-2xl max-w-sm w-full mx-auto overflow-hidden transition-all duration-300 animate-fadeInUp">
            {/* Header gradiente */}
            <div className="relative bg-gradient-to-r from-[#7B2F3D] to-[#d16d80] h-28">
              <div className="absolute inset-0 bg-opacity-20 bg-white"></div>
              <div className="absolute top-0 right-0 w-32 h-32 -mr-6 -mt-6 rounded-full bg-white bg-opacity-10"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 -ml-8 -mb-8 rounded-full bg-white bg-opacity-10"></div>
              <svg
                className="absolute bottom-0 left-0 w-full"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1440 320"
                preserveAspectRatio="none"
              >
                <path
                  fill="#fff"
                  d="M0,128L48,117.3C96,107,192,85,288,112C384,139,480,213,576,218.7C672,224,768,160,864,138.7C960,117,1056,139,1152,149.3C1248,160,1344,160,1392,160L1440,160L1440,320L0,320Z"
                ></path>
              </svg>

              {/* Botón cerrar */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
              >
                &times;
              </button>
            </div>

            {/* Avatar centrado */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2">
              <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-300 hover:border-[#7B2F3D] hover:scale-105">
                {photoUrl && !error ? (
                  <img
                    src={photoUrl}
                    alt="Foto de perfil"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#7B2F3D] to-[#d16d80] flex items-center justify-center text-white">
                    <User className="w-10 h-10" />
                  </div>
                )}
              </div>
            </div>

            {/* Contenido */}
            <div className="pt-20 pb-6 px-6">
              <UserInfo />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default UserPhoto;
