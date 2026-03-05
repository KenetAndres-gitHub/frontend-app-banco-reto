# Banco Sistema MVP - Frontend Application

Esta es la interfaz visual (Web SPA) del **Sistema Bancario MVP**, desarrollada integralmente con **Angular**. Sirve como punto de acceso y consumidora de la red transaccional para la visualización de reportes, cuentas y transacciones.

## 🚀 Arquitectura y Tecnologías
- **Framework Core:** Angular (Version 17+)
- **Estilos:** SCSS nativo / Variables CSS dinámicas
- **Enrutamiento:** Angular Router (SPA / Historia HTML5)
- **Containerización:** Docker Multietapa con un servidor HTTP altamente concurrido de **Nginx**.

---

## 🛠 Entorno de Ejecución (Desarrollo y Producción)

Para una portabilidad consistente, este repositorio abstrae sus librerías de `node_modules` en su contenedor listo para servir sus compilados. 

*(**Pre-requisito**: Asegúrate de que [el servicio `backend-api` se encuentra operativo y corriendo en el puerto 8080] de su repositorio respectivo antes de interactuar con la interfaz).*

### Opción 1: Despliegue con Docker Compose (Recomendado/Producción)

Asegúrate de tener instalado [Docker](https://www.docker.com/) en tu máquina.
La orquestación Docker usará compilación _multistage_, donde Node compila localmente los _assets_ optimizados, y descarta su peso integrándolo a la imagen super-ligera de **Nginx**.

1. Sitúate en la raíz del repositorio `frontend-app`.
2. Levanta la imagen y enlázala en segundo plano:
   ```bash
   docker-compose up --build -d
   ```
3. Accede al sistema desde tu navegador directamente en: `http://localhost:4200`
4. Dado que el Front-end se rige en un servidor SPA (Nginx), si intentas recargar la web o escribir una ruta profunda como `/clientes`, no arrojará código de error 404 y será interceptado exitosamente por Javascript gracias a los `try_files` re-escritos.

### Opción 2: Desarrollo Nativo y Servidor Angular Local

Si estás implementando nuevos controladores de UI y deseas utilizar HMR (_Hot Module Replacement_) de Angular CLI en vivo, ignora a Docker y compila localmente de esta forma:

1. Instala los paquetes nativos descritos en el `package.json`:
   ```bash
   npm install
   ```
2. Ejecuta Node dev server nativo:
   ```bash
   npm run start
   ```
   * *Opcionalmente si tienes el CLI global:* `ng serve`
3. El servidor se expondrá de manera iterativa sobre el CLI local en: `http://localhost:4200/`

---

## 📦 Estructura de Diseño Minimalista

No se ocuparon frameworks intrusivos en UI como Bootstrap o TailwindCSS. En pro del paradigma **SOLID y la independencia tecnológica**, el proyecto goza de una jerarquía visual regida solo por Vanilla SCSS dentro de `src/styles.scss`, el cual abstrae colores corporativos, utilidades, y animaciones en base a identificadores semánticos usando el Scope de los componentes Angular.
