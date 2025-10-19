import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState, createContext } from 'react';
import "preline/preline";
/* ********************************************************************************************************************************************* */
// Generales
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Homepage from './pages/Homepage';
import RutaProtegida from './components/seguridad/RutaProtegida';
import RedireccionSegunSesion from './components/seguridad/RedireccionSegunSesion';
import MainLayout from './components/MainLayout';

//Modulos 

/* ********************************************************************************************************************************************* */
export const AppContext = createContext();

function App() {
    const savedTheme = localStorage.getItem("theme");
    const [theme, setTheme] = useState(savedTheme || "dark");

    // Permisos desde sessionStorage
    /* ********************************************************************************************************************************************* */
  //* Roles de Seguridad 

    /* ********************************************************************************************************************************************* */
    // Función para evaluar los permisos en sessionStorage
    const evaluarPermisos = () => {
        const permisosStr = sessionStorage.getItem("permisos");
        if (!permisosStr) return;
        try {
            const permisos = JSON.parse(permisosStr);
            if (!Array.isArray(permisos)) throw new Error("Permisos mal formateados");
            //* Roles de Seguridad 
           
        } catch (error) {
            console.error("Error al leer o procesar permisos del sessionStorage:", error);
        }
    };


    useEffect(() => {
        evaluarPermisos();

        // Escuchamos evento global cuando permisos se actualicen
        const actualizarPermisos = () => evaluarPermisos();
        window.addEventListener("permisosActualizados", actualizarPermisos);

        return () => {
            window.removeEventListener("permisosActualizados", actualizarPermisos);
        };

        
    }, []);

    const switchTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <AppContext.Provider value={{ theme, switchTheme }}>
            <BrowserRouter>
                <Routes>
                    {/* Rutas públicas */}
                    <Route path="/" element={<LoginPage />} />
                    <Route path="/Register" element={<RegisterPage />} />

                    {/* Rutas protegidas */}
                    <Route element={
                        <RutaProtegida>
                            <MainLayout />
                        </RutaProtegida>
                    }>
                        {/* Landing Page */}
                        <Route path="/HomePage" element={<Homepage />} />
                        {/* ************************************************************************************************************************************** */}
                        {/* Configuraciones globales de plataforma */}
                        {/* ************************************************************************************************************************************** */}
                        

                        {/* ************************************************************************************************************************************** */}
                    </Route>

                    {/* Ruta comodín */}
                    <Route path="*" element={<RedireccionSegunSesion />} />
                </Routes>
            </BrowserRouter>
        </AppContext.Provider>
    );
}

export default App