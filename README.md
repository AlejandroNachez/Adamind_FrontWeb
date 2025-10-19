# Proyecto Frontend React.js – Documentación General

Este proyecto es una aplicación **SPA (Single Page Application)** desarrollada en **React.js con TypeScript**, integrada con Azure Active Directory para autenticación y conectada a un backend en .NET 8. El objetivo es administrar procesos administrativos y operativos con formularios complejos, control de permisos y carga de archivos.

---

## 📊 Arquitectura del Proyecto

El proyecto está estructurado de forma modular para facilitar la escalabilidad y el mantenimiento. Las carpetas principales incluyen:

```
src/
├── components/           # Componentes reutilizables (botones, modales, dropdowns)
├── context/              # Context API para loader, alertas y permisos
├── layout/               # MainLayout, Sidebar, NavBar
├── pages/ o views/       # Pantallas principales del sistema
├── routes/               # Definición y protección de rutas
├── services/             # Lógica para consumir APIs (axios)
├── utils/                # Funciones auxiliares
├── App.tsx
├── main.tsx
```

---

## 🚀 Funcionalidades Implementadas

- ✅ **Autenticación con Azure AD** mediante MSAL
- 🔑 **Consumo de APIs protegidas** con JWT
- 🔒 **Control de permisos** por usuario y ubicación
- 🔢 **Formulario compuesto**: encabezado + lista de amortizaciones
- 📤 **Carga de archivos** a Azure Blob Storage (a través del backend)
- ⚡ **Sistema global de alertas y loaders** con Context
- 🔄 **Dropdowns dependientes** y modales reutilizables
- 🌐 **Interfaz responsiva y moderna** con Tailwind CSS

---

## 📊 Tecnologías y Librerías Principales

### Core
- `React.js 18`
- `TypeScript`
- `React Router Dom`

### Autenticación
- `@azure/msal-browser`
- `@azure/msal-react`

### HTTP y APIs
- `axios`
- `api.ts`: instancia configurada

### Estilos y UI
- `Tailwind CSS`
- `Heroicons` / `Lucide-react`
- `shadcn/ui`: componentes accesibles y modernos

### Estado y contexto
- `Context API`
- Hooks personalizados: `useAlerta`, `useLoader`, `usePermisos`

### Validaciones (si aplica)
- `Yup` o `Zod`

### Carga de archivos
- HTML nativo con `FormData`

---

## 🔗 Integración con Backend (.NET 8)

- Todas las peticiones se realizan a APIs protegidas.
- Se envía token JWT desde el frontend para acceder a rutas como:
  - `/contratoEncabezado`
  - `/contratoAvance`
  - `/contratoSap`
  - `/sc/{correo}/{ubicacion}` para permisos
- Uso de modelos compartidos tipo DTO como:
  - `ContratoEncabezadoRequest`
  - `ContratoAvancesConArchivoRequest`

---

## 🌐 Componentes Notables

- `DropdownProveedores` / `DropdownContrato`: con dependencia entre ellos.
- `ModalAmortizacion`: modal reutilizable con validaciones.
- `TabsContrato`: control de secciones con tabs.
- `BtnEnviarComponent`: centraliza lógica de envío.
- `AlertaGlobal`: muestra alertas visuales (error/éxito).
- `useLoader`: spinner global con color personalizado `#7b2f3d`.

---

## 🔧 Buenas Prácticas Aplicadas

- ✅ Código modular y reutilizable
- ✅ Separación de UI, servicios y lógica de negocio
- ✅ Uso de tipado fuerte (TypeScript)
- ✅ Manejo adecuado de errores y alertas globales
- ✅ Consistencia en el estilo visual
- ✅ Integración segura con APIs protegidas por Azure AD

---

## 📝 Autor y Mantenimiento

Este proyecto es desarrollado y mantenido por **Equipo de desarrollo Edr Silver**.

Para cualquier duda técnica, revisa los servicios dentro de `services/` o los hooks dentro de `context/`.

---

## ✈️ Futuras mejoras sugeridas

- Implementar validaciones completas con Yup o Zod
- Internacionalización (i18n)
- Modo oscuro
- Testing con React Testing Library