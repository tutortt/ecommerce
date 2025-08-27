// data.js
import { readFileSync, writeFileSync } from 'fs';

export function obtenerProductos() {
  return JSON.parse(readFileSync('productos.json'));
}

export function guardarProductos(productos) {
  writeFileSync('productos.json', JSON.stringify(productos, null, 2));
}