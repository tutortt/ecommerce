// index.js
import express from "express";
import rutasApi from "./routes/index.js";
const app = express();
const port = 3000;

// Ruta básica
app.get("/", (req, res) => {
  res.send("¡Bienvenidos a mi tienda online!");
});

// Middleware para parsear JSON
app.use(express.json());
// Middleware para registrar peticiones
app.use((req, res, next) => {
  console.log(`Petición: ${req.method} ${req.url}`);
  next();
});


// Usar las rutas de la API
rutasApi(app);

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
