import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import webRoutes from './routes/web.js';
import apiRoutes from './routes/api.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3333;

await connectDB();

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/img', express.static(path.join(__dirname, 'img')));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use('/', webRoutes);
app.use('/api', apiRoutes);

// Levanta el servidor y muestra los endpoints disponibles
app.listen(PORT, () => {
  console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📡 API disponible en http://localhost:${PORT}/api\n`);
  console.log('Endpoints de la API:');
  console.log('  GET    /api/champions                    → Todos los proyectos (campeones)');
  console.log('  GET    /api/champions?section=mago        → Filtrar por sección');
  console.log('  GET    /api/champions?difficulty=Alta     → Filtrar por dificultad');
  console.log('  GET    /api/champions?section=mago&difficulty=Alta → Filtrar por 2 campos');
  console.log('  GET    /api/champions/:id                 → Un proyecto');
  console.log('  POST   /api/champions                     → Crear proyecto');
  console.log('  PUT    /api/champions/:id                 → Modificar proyecto');
  console.log('  DELETE /api/champions/:id                 → Eliminar proyecto');
  console.log('  POST   /api/clients                       → Crear cliente');
  console.log('  GET    /api/clients                       → Todos los clientes');
  console.log('  GET    /api/clients/:id/champions         → Proyectos de un cliente\n');
});
