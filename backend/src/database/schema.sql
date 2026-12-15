CREATE TABLE IF NOT EXISTS marcas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL COLLATE NOCASE UNIQUE,
  descripcion TEXT,
  activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
);

CREATE TABLE IF NOT EXISTS categorias (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL COLLATE NOCASE UNIQUE,
  slug TEXT NOT NULL COLLATE NOCASE UNIQUE,
  descripcion TEXT,
  activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1))
);

CREATE TABLE IF NOT EXISTS productos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nombre TEXT NOT NULL,
  marca_id INTEGER NOT NULL REFERENCES marcas(id) ON UPDATE RESTRICT ON DELETE RESTRICT,
  descripcion TEXT,
  precio NUMERIC CHECK (precio IS NULL OR precio >= 0),
  precio_transferencia NUMERIC CHECK (precio_transferencia IS NULL OR precio_transferencia >= 0),
  imagen TEXT NOT NULL,
  presentacion TEXT,
  categoria_id INTEGER NOT NULL REFERENCES categorias(id) ON UPDATE RESTRICT ON DELETE RESTRICT,
  activo INTEGER NOT NULL DEFAULT 1 CHECK (activo IN (0, 1)),
  fecha_creacion TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  fecha_actualizacion TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  UNIQUE (nombre COLLATE NOCASE, marca_id)
);

CREATE INDEX IF NOT EXISTS idx_productos_activo_categoria
  ON productos (activo, categoria_id);
CREATE INDEX IF NOT EXISTS idx_productos_activo_marca
  ON productos (activo, marca_id);
