# Proyecto Módulo 7 - Node.js, Express, PostgreSQL y Sequelize

## Descripción

Este proyecto corresponde a la **Parte 2 – Módulo 7: Acceso a datos en aplicaciones Node**.  
Consiste en una aplicación backend desarrollada con **Node.js**, **Express**, **PostgreSQL** y **Sequelize**, enfocada en la conexión a base de datos, operaciones CRUD, uso de ORM, relaciones entre entidades y manejo de transacciones.

La aplicación permite:

- Conectar un servidor Express a una base de datos PostgreSQL.
- Realizar operaciones CRUD sobre usuarios.
- Consultar usuarios mediante SQL manual y mediante ORM.
- Modelar relaciones entre entidades.
- Consultar datos relacionados usando `include`.
- Ejecutar una transacción con rollback en caso de error.
- Manejar errores y validaciones de forma centralizada.

Este desarrollo responde a los requerimientos del módulo, donde se solicita una conexión estable a base de datos, CRUD completo, uso de ORM, relaciones entre modelos y una operación transaccional. :contentReference[oaicite:1]{index=1}

---

## Tecnologías utilizadas

- Node.js
- Express.js
- PostgreSQL
- Sequelize
- dotenv
- nodemon

---

## Estructura del proyecto

```bash
src/
├── app.js
├── server.js
├── config/
│   └── db.js
├── controllers/
│   ├── user.controller.js
│   └── transaction.controller.js
├── middlewares/
│   ├── error.middleware.js
│   └── notFound.middleware.js
├── models/
│   ├── User.js
│   ├── Order.js
│   └── index.js
├── routes/
│   ├── index.js
│   ├── user.routes.js
│   └── transaction.routes.js
├── services/
│   └── seed.service.js
└── utils/
    └── response.js
