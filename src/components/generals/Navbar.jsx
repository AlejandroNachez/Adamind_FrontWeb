import React from "react";
import { useMsal } from "@azure/msal-react";
import { FaBars, FaChevronLeft } from "react-icons/fa";
import UserPhoto from "../azureAd/UserPhoto"; 

const NavBarEndeavour = ({ toggleSidebar, isSidebarOpen, pageTitle }) => {
  
  const { accounts, instance } = useMsal();

  const user = accounts[0] || {
    name: "Invitado",
    username: "sin.correo@dominio.com"
  };
  
  return (
    <nav className="bg-white border-b border-gray-200 shadow-md px-4 sm:px-6 py-3 flex items-center justify-between">
      {/* Menú lateral e ícono */}
      <div className="flex items-center gap-4">
        <button onClick={toggleSidebar} className="text-slate-600 text-xl">
          {isSidebarOpen ? <FaChevronLeft /> : <FaBars />}
        </button>
        <div className="flex items-center">
          <span className="w-1 h-6 sm:h-7 bg-[#b32b36] mr-2 rounded"></span>
          <h1 className="text-lg sm:text-xl font-bold text-black">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Usuario */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="text-right leading-tight truncate max-w-[140px] sm:max-w-none">
          <span className="block text-black font-medium text-sm sm:text-base truncate">
            {user.name || user.username}
          </span>
          <span className="block text-gray-500 text-xs sm:text-sm truncate">
            {user.username}
          </span>
        </div>

        {/* Foto del usuario autenticado */}
        <UserPhoto />
      </div>
    </nav>
  );
};

export default NavBarEndeavour;
