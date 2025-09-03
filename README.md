
# 🔐 Node.js OAuth2 + Prisma Auth API

## Descripción
Esta es una **API RESTful authenticacion y autorizacion** construida con Node.js, Express y Prisma, diseñada para **gestionar autenticación y autorización interna** sin depender de servicios externos. Pensada como base para proyectos **multiempresa** (multi-tenant) con escalabilidad, seguridad y buenas prácticas.

Incluye:

## ✨ Características principales
- Autenticación de usuarios con **OAuth2.0** y **JWT** (tokens de acceso y refresh).
- Roles y permisos con control de acceso (RBAC).
- Encriptación de contraseñas con **bcryptjs**.
- Arquitectura modular (**controllers, services, middlewares, models**). Escalable y fácil de mantener.
- Validación de requests con **express-validator**.
- Configuración centralizada con **dotenv**.
- Logging y seguridad con **morgan** y **cors**.
- Compatible con **PostgreSQL** vía **Prisma ORM**.
- Preparado para **cache con Redis** (mejora futura).
- Soporte para **multiempresa y multisucursal**.
- Buenas prácticas de seguridad y código limpio.


Este proyecto demuestra habilidades clave en **backend moderno, seguridad, manejo de bases de datos y diseño de arquitecturas escalables**.


## Tecnologías y herramientas

- **Node.js + Express** → Servidor y rutas.  
- **Prisma ORM** → Modelos y gestión de base de datos.  
- **PostgreSQL** → Base de datos relacional.  
- **JWT** → Seguridad y autenticación de endpoints.  
- **bcryptjs** → Hash de contraseñas.  
- **dotenv** → Configuración de entorno.  
- **cors y morgan** → Middlewares para CORS y logging.  
- **express-validator** → Validación de requests.  
- **nodemon** → Desarrollo y recarga automática.  
- **Redis** (futuro) → Cache de sesiones y tokens.  


## Arquitectura del proyecto
proyecto
   /src
    │
    ├── /controllers # Controladores (manejan la lógica de las rutas)
    ├── /services # Lógica de negocio (reglas de negocio y transformaciones)
    ├── /models # Modelos de datos (interacción con la base de datos vía Prisma)
    ├── /routes # Definición de rutas
    ├── /middlewares # Middlewares personalizados (auth, validación, logging)
    ├── /config # Configuración (BD, variables de entorno)
    ├── /utils # Utilidades (funciones auxiliares, constantes)
    ├── /tests # Pruebas (unitarias, de integración)
    ├── /app.js # Configuración principal de la app
    └── server.js # Punto de arranque del servidor

## ⚡ Instalación y configuración

### 1. Clonar repositorio
```bash
git clone https://github.com/cetzal/authforge-nz.git
cd oauth2-prisma-auth
```
### 2 Instalar dependencias
```bash
    npm install
```

## 👨‍💻 Autor

Desarrollado por Omar cetzal
📌 Perfil orientado a: Backend Development, Arquitectura de Software y APIs seguras
