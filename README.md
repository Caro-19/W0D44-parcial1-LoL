# League of Legends Champions — Parcial 1 Aplicaciones Híbridas

## Descripción
API web temática (campeones de League of Legends = "proyectos") + entidad Cliente,
cumpliendo únicamente con lo pedido en las 3 partes del Parcial 1 (sin agregados
fuera de la consigna).

- **Base de datos:** MongoDB → `AH20232CP1`
- **Colecciones:** `Champions` (proyectos) y `Clients` (clientes)
- **Puerto:** 3333
- **Driver:** Driver nativo de MongoDB (`mongodb`), sin ODM (sin Mongoose)
- **Módulos:** ECMAScript Modules (`import`/`export`) en todo el proyecto

---

## 🚀 Instalación y uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
El archivo `.env` ya está creado. Modificá si tu MongoDB usa otra URI:
```
PORT=3333
MONGODB_URI=mongodb://localhost:27017/AH20232CP1
```

### 3. Poblar la base de datos (seed)
```bash
npm run seed
```
Esto inserta 2 clientes y 30 campeones (5 por cada rol), repartiendo todos los
campeones entre ambos clientes (todo proyecto se crea para un cliente en particular).

### 4. Iniciar el servidor
```bash
npm start
# o en modo desarrollo (auto-reload):
npm run dev
```

### 5. Abrir en el navegador
```
http://localhost:3333
```

---

## 📁 Estructura del proyecto (división de responsabilidades)

```
├── app.js                        ← Entrada principal (puerto 3333)
├── seed.js                       ← Script para poblar MongoDB
├── .env
├── config/
│   └── db.js                     ← Conexión con el driver nativo de MongoDB
├── services/                     ← Acceso a datos (única capa que habla con Mongo)
│   ├── championService.js
│   └── clientService.js
├── controllers/                  ← Lógica de request/response
│   ├── championApiController.js  ← Controller de la API de proyectos
│   ├── clientApiController.js    ← Controller de la API de clientes
│   └── pageController.js         ← Controller de las vistas (páginas dinámicas)
├── routes/
│   ├── api.js                    ← Rutas de la API REST
│   └── web.js                    ← Rutas de las páginas del sitio
├── views/                        ← EJS (páginas dinámicas)
│   ├── index.ejs
│   ├── section.ejs
│   ├── champion.ejs
│   └── partials/layout.ejs
└── public/css/style.css
```

Flujo de una request: **route → controller → service → MongoDB (driver nativo)**.
Las vistas nunca acceden a la base de datos directamente, y los controllers
nunca arman queries de Mongo a mano: eso vive solo en `services/`.

---

## 🌐 Páginas Web (Parte 1)

| URL | Descripción |
|-----|-------------|
| `/` | Home con los 6 roles (secciones) |
| `/section/:section` | Proyectos (campeones) de esa sección únicamente |
| `/champion/:id` | Detalle de un proyecto (nombre, descripción, región, dificultad/rol, link, imagon) |

Cada proyecto (campeón) muestra como mínimo 5 datos: nombre, descripción,
región y dificultad (según temática), **link** al perfil oficial e **imagon**
de preview. La consigna solo pide páginas dinámicas para el listado de
proyectos/secciones — no pide vistas web para la entidad Cliente, así que
Cliente vive únicamente en la API (ver más abajo).

---

## 📡 API REST — Endpoints (Parte 2 y 3)

### Proyectos (Champions)
```
GET    /api/champions                          Traer todos
GET    /api/champions?section=mago             Filtrar por sección
GET    /api/champions?difficulty=Alta           Filtrar por dificultad
GET    /api/champions?section=mago&difficulty=Alta   Filtrar por 2 campos a la vez
GET    /api/champions/:id                       Traer uno
POST   /api/champions                          Crear
PUT    /api/champions/:id                       Modificar
DELETE /api/champions/:id                       Eliminar
```

Body para **crear** un proyecto (clientId es obligatorio: todo proyecto se
crea para un cliente en particular):
```json
{
  "name": "Ahri",
  "title": "La Zorra de Nueve Colas",
  "description": "Ahri es un ser mágico con conexión con el poder latente de Runeterra.",
  "section": "mago",
  "region": "Ionia",
  "difficulty": "Media",
  "img": "https://picsum.photos/400/225",
  "link": "https://www.leagueoflegends.com/es-es/champions/ahri/",
  "clientId": "665fa1..."
}
```

### Clientes (Parte 3)
```
POST   /api/clients                            Crear cliente
GET    /api/clients                            Traer todos los clientes
GET    /api/clients/:id/champions              Proyectos de un cliente en particular
```

Body para crear un cliente:
```json
{
  "nombre": "Fnatic Esports",
  "foto": "https://picsum.photos/300/300",
  "descripcion": "Organización de esports."
}
```

Relación: un cliente puede tener 0 o más proyectos; un proyecto siempre se
crea para un cliente en particular (`clientId` obligatorio en `Champions`).

---

## 🗃️ Estructura de los documentos en MongoDB

### Colección `Champions`
```json
{
  "_id": "ObjectId",
  "name": "Jinx",
  "title": "La Soltadora",
  "description": "Texto descriptivo...",
  "section": "tirador",
  "region": "Zaun",
  "difficulty": "Media",
  "img": "https://picsum.photos/400/225",
  "link": "https://www.leagueoflegends.com/...",
  "clientId": "ObjectId",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Colección `Clients`
```json
{
  "_id": "ObjectId",
  "nombre": "Fnatic Esports",
  "foto": "https://picsum.photos/300/300",
  "descripcion": "Organización de esports.",
  "createdAt": "Date"
}
```

---

## ✅ Checklist contra la consigna del Parcial 1 (sin agregados extra)

- [x] Menú con 6 secciones (≥ 5 pedidas), cada una redirige a su propia página.
- [x] Cada proyecto muestra ≥ 5 datos, incluyendo un link y una imagon.
- [x] Datos en base `AH20232CP1`.
- [x] API con las 4 reglas básicas (GET, POST, PUT, DELETE) + filtro por 2 campos.
- [x] Entidad Cliente (nombre, foto, descripción) con relación 1-N hacia proyectos.
- [x] Endpoint para crear cliente, traer todos los clientes y traer los
      proyectos de un cliente en particular (solo esos 3, tal como pide la consigna).
- [x] Sólo se guardan/aceptan los campos que el sistema necesita (whitelist en los controllers).
- [x] División de responsabilidades: views / controllers / services / routes.
- [x] Driver nativo de MongoDB (sin Mongoose).
- [x] ECMAScript Modules en todo el proyecto.
- [x] Uso de Express.
