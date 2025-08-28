// routes/productos.router.js
import express from "express";
import { obtenerProductos, guardarProductos } from "../data.js";


const router = express.Router();

// Ruta para listar todos los productos
router.get("/", (req, res) => {
  const productos = obtenerProductos();
  res.json(productos);
});

// Ruta para ver un producto por ID
router.get("/:id", (req, res) => {
  const productos = obtenerProductos();
  const producto = productos.find((p) => p.id === parseInt(req.params.id));
  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  res.json(producto);
});

// Ruta para agregar un producto
router.post("/", (req, res) => {
  const nuevoProducto = req.body;
if (!nuevoProducto.nombre || !nuevoProducto.precio || !nuevoProducto.stock) {
  return res.status(400).json({
    error: "Debes enviar todos los campos: nombre, precio y stock"
  });
}


  const productos = obtenerProductos();

  let nuevaId;
  if (productos.length > 0) {
    nuevaId = productos[productos.length - 1].id + 1;
  } else {
    nuevaId = 1;
  }

  const productoConId = { id: nuevaId, ...nuevoProducto };
  productos.push(productoConId);

  guardarProductos(productos);

  res.status(201).json({
    mensaje: "Producto agregado correctamente",
    producto: productoConId,
  });
});

// Ruta para actualizar un producto
// Ruta para actualizar un producto
router.put("/:id", (req, res) => {
  const productos = obtenerProductos(); // Traemos todos los productos
  const id = parseInt(req.params.id);   // Convertimos el id que llega en número

  // Buscamos el producto en la lista
  const producto = productos.find(p => p.id === id);

  if (!producto) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  // Validamos y actualizamos solo si el campo existe y no está vacío
  if (req.body.nombre !== undefined) {
    if (req.body.nombre.trim() === "") {
      return res.status(400).json({ error: "El campo 'nombre' no puede estar vacío" });
    }
    producto.nombre = req.body.nombre;
  }

  if (req.body.precio !== undefined) {
    if (isNaN(req.body.precio) || req.body.precio <= 0) {
      return res.status(400).json({ error: "El campo 'precio' debe ser un número mayor a 0" });
    }
    producto.precio = req.body.precio;
  }

  if (req.body.stock !== undefined) {
    if (isNaN(req.body.stock) || req.body.stock < 0) {
      return res.status(400).json({ error: "El campo 'stock' debe ser un número mayor o igual a 0" });
    }
    producto.stock = req.body.stock;
  }

  // Guardamos la lista actualizada
  guardarProductos(productos);

  res.json({
    mensaje: "Producto actualizado correctamente",
    producto: producto,
  });
});


// Ruta para eliminar un producto
router.delete("/:id", (req, res) => {
  const productos = obtenerProductos();
  const productoIndex = productos.findIndex(
    (p) => p.id === parseInt(req.params.id)
  );
  if (productoIndex === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }
  productos.splice(productoIndex, 1);
  guardarProductos(productos);
  res.json({ mensaje: "Producto eliminado correctamente" });
});

export default router;
