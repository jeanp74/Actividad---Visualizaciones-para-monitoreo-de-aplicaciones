# Mini API de productos

API sencilla con Express para consultar y administrar productos en memoria.

## Requisitos

- Docker Desktop instalado y en ejecucion.
- Docker Compose disponible desde la terminal.

## Levantar con Docker

Desde esta carpeta:

```bash
docker compose up --build -d
```

La API queda disponible en:

```text
http://localhost:3000
```

Se usa el puerto `3000` en el equipo y dentro del contenedor.

## Probar endpoints

```bash
curl http://localhost:3000/
curl http://localhost:3000/api/productos
curl http://localhost:3000/api/productos/rapidos
curl http://localhost:3000/api/productos/lentos
curl http://localhost:3000/api/productos/1
curl http://localhost:3000/metrics
```

`GET /api/productos` y `GET /api/productos/lentos` responden con una demora artificial entre 1 y 2 segundos.
`GET /api/productos/rapidos` responde sin demora artificial.
`GET /metrics` expone metricas en texto compatible con Prometheus.

## Estructura de POST, PUT y DELETE

### POST - Crear producto

Se usa para agregar un producto nuevo.

```text
POST /api/productos
Content-Type: application/json
```

Body esperado:

```json
{
  "nombre": "Monitor",
  "precio": 300
}
```

Ejemplo con `curl`:

```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Monitor\",\"precio\":300}"
```

Respuesta esperada:

```json
{
  "id": 1760000000000,
  "nombre": "Monitor",
  "precio": 300
}
```

### PUT - Actualizar producto

Se usa para modificar un producto existente por su `id`.

```text
PUT /api/productos/:id
Content-Type: application/json
```

Body esperado:

```json
{
  "nombre": "Laptop actualizada",
  "precio": 1100
}
```

Tambien puedes enviar solo el campo que quieras cambiar:

```json
{
  "precio": 1100
}
```

Ejemplo con `curl`:

```bash
curl -X PUT http://localhost:3000/api/productos/1 \
  -H "Content-Type: application/json" \
  -d "{\"precio\":1100}"
```

Respuesta esperada:

```json
{
  "id": 1,
  "nombre": "Laptop",
  "precio": 1100
}
```

### DELETE - Eliminar producto

Se usa para eliminar un producto existente por su `id`.

```text
DELETE /api/productos/:id
```

No necesita body.

Ejemplo con `curl`:

```bash
curl -X DELETE http://localhost:3000/api/productos/1
```

Respuesta esperada:

```json
{
  "mensaje": "Eliminado",
  "producto": {
    "id": 1,
    "nombre": "Laptop",
    "precio": 1200
  }
}
```

## Comandos utiles

Ver estado:

```bash
docker compose ps
```

Ver logs:

```bash
docker compose logs -f
```

Detener y eliminar el contenedor:

```bash
docker compose down
```

Reconstruir despues de cambios:

```bash
docker compose up --build -d
```
