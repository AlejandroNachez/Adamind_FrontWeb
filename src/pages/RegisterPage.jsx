import { AppContext } from "../App.jsx";
import { useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";
//import Velas from "../assets/velas.png";

function RegisterPage() {
    const { theme, switchTheme } = useContext(AppContext);
    const location = useLocation();

    useEffect(() => {
        window.HSStaticMethods.autoInit();
    }, [location.pathname]);

    return (


        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-md">


                <form class="max-w-sm mx-auto">


                    <div className="mb-1 flex-1 justify-items-center">

                        <h1 className="text-3xl font-bold text-center">Gestión de Contratos</h1>
                    {/*<img src={Velas} alt="Endeavour Silver" className="h-20 w-20" />*/}
                        <h1 className="font-bold" >Registrarse</h1>
                        <h1 className="font-light text-sm text-gray-500" >Registro</h1>
                    </div>


                    <br>
                    </br>

                    <div class="mb-5">
                        <label for="email" class="block mb-2 text-sm font-medium text-black-900 ">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            class="bg-white border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            placeholder="Introduce tu correo"
                            required
                        />
                    </div>
                    <div class="mb-5">
                        <label for="password" class="block mb-2 text-sm font-medium text-gray-900">Contraseña</label>
                        <input type="password" id="password" class="bg-white border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            placeholder="Introduce tu contraseña"
                            required />
                    </div>
                    <div class="mb-5">
                        <label for="email" class="block mb-2 text-sm font-medium text-black-900 ">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            class="bg-white border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            placeholder="Introduce tu correo"
                            required
                        />
                    </div>

                    <div class="mb-5">
                        <label for="email" class="block mb-2 text-sm font-medium text-black-900 ">Correo electrónico</label>
                        <input
                            type="email"
                            id="email"
                            class="bg-white border border-gray-300 text-black text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
                            placeholder="Introduce tu correo"
                            required
                        />
                    </div>
                    <button type="submit" class="text-white bg-red-700 hover:bg-gray-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center">
                        Iniciar sesión
                    </button>

                    <br />
                    <br />
                    <div className="text-center flex flex-row text-sm justify-center items-center space-x-2">
                        <h1 className="font-light text-gray-500">¿Olvidaste tu contraseña?</h1>
                        <a href="" className="text-gray-500 hover:text-blue-700">Restablecer contraseña</a>
                    </div>


                </form>

            </div>
        </div>


    );
}

export default RegisterPage;