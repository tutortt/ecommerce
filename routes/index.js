import productosRouter from "./productos.router.js";
import usuariosRouter from "./usuarios.router.js";

function rutasApi(app) {
  app.use("/productos", productosRouter);
  app.use("/usuarios", usuariosRouter);
}

export default rutasApi;
