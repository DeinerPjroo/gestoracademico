# Gestor Académico de Publicaciones

Aplicación móvil/web construida con Expo, React Native y TypeScript. Consume un backend local en Node.js, que sincroniza usuarios y publicaciones desde JSONPlaceholder y guarda la información en MySQL local, visible desde MySQL Workbench.

## Instalación

Backend:

```bash
cd Backend
npm install
npm start
```

Frontend:

```bash
cd Frontend
npm install
npx expo start --port 8081
```

## Base de datos MySQL

El backend crea automáticamente la base de datos al iniciar:

```sql
gestor_academico_publicaciones
```

También puedes ejecutar manualmente el archivo:

```text
Backend/schema.sql
```

Credenciales usadas en `Backend/server.js`:

```text
host: 127.0.0.1
port: 3306
user: root
password: vacío
```

## Arquitectura

- `Backend/server.js`: API local, creación de base de datos, migraciones, sincronización con JSONPlaceholder y CRUD de publicaciones.
- `Backend/schema.sql`: script SQL para crear la base y tablas desde MySQL Workbench.
- `Frontend/src/repositories`: consume el backend local; las pantallas no ejecutan SQL.
- `Frontend/src/services`: servicios de backend y sincronización.
- `Frontend/src/hooks`: estado reutilizable para usuarios, publicaciones y sincronización.
- `Frontend/src/screens`: pantallas principales de la app.
- `Frontend/src/components`: componentes reutilizables.

## Pantallas

- `Inicio`: muestra totales, última sincronización y botón para sincronizar API.
- `Usuarios`: lista usuarios con búsqueda.
- `Detalle del usuario`: muestra datos completos y publicaciones asociadas.
- `Publicaciones`: lista publicaciones y filtra por estado.
- `Formulario de publicación`: crea, edita y elimina publicaciones.
- `Detalle de publicación`: muestra contenido completo, autor y fechas.

## Esquema

Tabla `usuarios_api`:

- `id`: identificador local autoincremental.
- `id_api`: identificador de JSONPlaceholder, único.
- `nombre`, `usuario`, `correo`, `telefono`, `ciudad`, `empresa`.
- `fecha_sincronizacion`.

Tabla `publicaciones_api`:

- `id`: identificador local autoincremental.
- `id_api`: identificador de JSONPlaceholder o `0` para publicaciones locales.
- `usuario_id_api`: referencia a `usuarios_api.id_api`.
- `titulo`, `contenido`, `estado`.
- `fecha_creacion_local`, `fecha_actualizacion_local`.

## Endpoints principales

- `GET /stats`
- `POST /sync`
- `GET /usuarios`
- `GET /usuarios?search=texto`
- `GET /usuarios/:id_api`
- `GET /publicaciones`
- `GET /publicaciones?usuario_id_api=1`
- `GET /publicaciones?estado=publicado`
- `POST /publicaciones`
- `PUT /publicaciones/:id`
- `DELETE /publicaciones/:id`
