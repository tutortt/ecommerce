// index.js
import express from "express";
import { obtenerProductos, guardarProductos } from "./data.js";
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


// Ruta para la página principal
app.get("/", (req, res) => {
  res.send("¡Bienvenidos a mi tienda online!");
});

// Ruta para listar todos los productos
app.get("/productos", (req, res) => {
  const productos = obtenerProductos();
  res.json(productos);
});

// Ruta para ver un producto por ID
app.get("/productos/:id", (req, res) => {
  const productos = obtenerProductos();
  const producto = productos.find((p) => p.id === parseInt(req.params.id));
  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  res.json(producto);
});

// Ruta para agregar un producto
app.post("/productos", (req, res) => {
  const nuevoProducto = req.body;
  if (!nuevoProducto.nombre || !nuevoProducto.precio || !nuevoProducto.stock) {
    return res
      .status(400)
      .json({ error: "Debes enviar nombre, precio y stock" });
  }
  // Traemos la lista de productos que ya existen
  const productos = obtenerProductos();
  // Creamos un id nuevo: si hay productos, tomamos el último id y sumamos 1, si no hay, será 1
  let nuevaId;
  if (productos.length > 0) {
    nuevaId = productos[productos.length - 1].id + 1;
  } else {
    nuevaId = 1;
  }
  // Creamos el producto completo con id
  const productoConId = { id: nuevaId, ...nuevoProducto };
  // Lo guardamos en la lista
  productos.push(productoConId);
  // Guardamos la lista actualizada en el archivo JSON
  guardarProductos(productos);
  // Respondemos al cliente confirmando que se agregó
  res.status(201).json({
    mensaje: "Producto agregado correctamente",
    producto: productoConId,
  });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
