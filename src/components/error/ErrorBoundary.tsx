import React, { ErrorInfo } from 'react';
import { useLocation } from "react-router-dom";

interface ErrorBoundaryProps {
    children: React.ReactNode; // Define que el componente puede recibir hijos
}

interface ErrorBoundaryState {
    hasError: boolean; // Define el estado que indica si hay un error
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: Error) {
        // Actualiza el estado para que el siguiente renderizado muestre la UI de fallback
        return { hasError: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        // Puedes registrar el error en un servicio de monitoreo
        console.error("Error capturado en ErrorBoundary:", error, info);
    }

    render() {
        if (this.state.hasError) {
            // Puedes renderizar cualquier UI de fallback
            return <h1>Algo salió mal. Por favor, intenta de nuevo más tarde.</h1>;
        }

        return this.props.children; 
    }
}

export default ErrorBoundary;