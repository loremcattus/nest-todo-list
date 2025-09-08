<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

## Información importante

### Requerimientos previos

- Versión de node 20 o superior (es recomendable usar versión del archivo `.node-version`)

- Crear archivo `.env` basado en el archivo `.env.template` (recomendable no cambiar nombre de la carpeta del archivo .db)

- Ejecutar `npm install` (si bien normalmente prefiero pnpm, este manejador de paquetes presenta problemas con sqlite que no logre solucionar rápido)

### Comandos de consola principales

- Construir aplicación `npm run build`

- Iniciar servidor `npm run start`.

- Ejecutar pruebas `npm run test`. (Solo se realizaron test unitarios sobre create-task.dto)

### Decisiones de diseño

- Se optó por utilizar NestJS, ya que trabaja sobre Express por defecto y nos brinda las herramientas necesarias para desarrollar rápidamente cumpliendo facilmente con todos los criterios de evaluación:
  - Código claro, estructurado, mantenible y legible (dependiendo de los conocimientos del equipo sobre el framework).
  - Uso correcto de métodos HTTP, códigos de estado, formatos de respuesta; mediante sus códigos de error declarativos y sus Exception Filters.
  - Librerías listas y documentación clara para trabajar con websockets/socket.io y su manejo de eventos.
  - Archivos para test unitarios listos para desarrollar mediante su cli.
  - Librerías listas para implementar distintos ORMs y realizar consultas correctas y seguras a la base de datos, además de usar lenguaje declarativo.
  - Además de permitirnos escalar con facilidad en caso de requerirlo.

- Se optó por utilizar TypeORM (por sobre Prisma) por su facilidad de configuración, y todas las ventajas que se presentan al hacer uso de un ORM (por sobre escribir SQL directamente).

- No se modificó la arquitectura modular que ya plantea NestJS para su uso.

- Se decidió mantener tasks.gateway dentro del mismo modulo y no crear uno nuevo, ya que es un archivo muy simple y no se espera un crecimiento del proyecto.

## Probar

### Mediante el front

- Abrir en cualquier navegador (solo se testeo en navegadores basados en chromium) el archivo index.html en dos pestañas distintas, también se puede abrir en navegadores distintos o incluso en sesiones diferentes haciendo uso de incognito, el funcionamiento será el mismo.

### Mediante postman
Se debe realizar la conexión mediante Socket.IO y escuchar a los eventos: newTask; taskUpdated; taskDeleted.
