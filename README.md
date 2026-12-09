# CRM Ventas

Página web para llevar el inventario, las ventas, las compras y los fiados de un negocio de cigarros. Funciona en el navegador del computador y del teléfono, y se puede instalar como app.

Dirección de la página: https://gestionatudesk.github.io/CRM-Cigarros/

## Qué hace

- **Resumen:** ventas y ganancia del día y del mes, inventario a costo y a precio de venta, ganancia estimada del inventario, cuentas por cobrar, productos por reponer con sugerido de compra y gráfico de los más vendidos.
- **Vender:** registra ventas por unidad, caja o brazo, con precio especial opcional (muestra el porcentaje de descuento), ventas de contado (con tipo de pago) o fiadas y cotización descargable en JPG. Cada venta recibe un código único V000000. Al final está el historial de ventas, con filtros, recibo y anulación con confirmación.
- **Inventario:** productos con línea, sublínea, marca y tipo, costos, precios, IVA opcional del 16 %, ajustes de stock, semáforo de alertas, costo del stock calculado con el costo unitario actual por las unidades disponibles, ventana de últimos 10 movimientos por producto y exportación a Excel.
- **Compras:** registra compras de varios productos dentro de una misma factura, de contado o a crédito; crea productos nuevos y agrupa las facturas con "Ver registro". Las compras a crédito se pagan después desde Tesorería.
- **Clientes:** listado independiente con código secuencial CLAR1-00001, búsqueda por código, nombre, RIF/cédula, teléfono o dirección, datos editables y estado activo/inactivo. No permite eliminar clientes con ventas asociadas.
- **Deudores (antes Fiados):** deudas por cliente, abonos con ventana de registro y confirmación, tipos de pago y fecha de cada pago. La edición de datos del cliente se realiza desde el módulo Clientes.
- **Tesorería:** total cobrado, ganancia cobrada, dinero para reposición de mercancía, dinero usado, reposiciones de dinero, saldos por tipo de pago y alertas. Si los gastos superan la ganancia disponible, el excedente se descuenta del fondo de mercancía y se muestra cuánto se utilizó. Incluye gráficos y filtros de periodo.
- **Tasas:** tasa oficial (BCV), tasa Binance y tasa de venta, con actualización automática.
- **Admin:** publica los datos en GitHub para verlos en otros dispositivos.
- **Exportar:** Excel en Inventario, Compras, Historial, Fiados y Tesorería; JPG de cotización en Vender. El historial separa fecha y hora y refleja el nombre actualizado del cliente.

## Acceso y tema

- **Inicio de sesión:** hay cuatro roles: Administrador (todo), Ventas (Vender, Deudores, Tasas y Admin), Cobranzas (Deudores, Tesorería y Admin) y Almacén (Inventario, Compras y Admin). Se escribe una vez por día; la casilla "Recordar inicio de sesión" mantiene la sesión hasta 3 días y precarga el usuario. El formulario permite que el navegador guarde la clave. El administrador cambia claves, las ve con el ojo y crea usuarios con el botón +, los edita (nombre, clave, rol y estatus) desde Admin. Es un acceso básico, no seguridad fuerte (ver Seguridad).
- **Tema:** se abre con el tema del dispositivo y un botón arriba a la derecha cambia entre claro y oscuro.

## Archivos del repositorio

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La página completa (código y diseño) |
| `manifest.json` | Datos para instalarla como app (nombre "CRM Ventas") |
| `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` | Ícono de la app (logo de Bigott) |
| `datos/ventas.json` | Ventas, clientes y dinero usado publicados |
| `datos/inventario.json` | Productos, movimientos de inventario y compras |
| `datos/config.json` | Tasas de cambio y su historial |
| `MANUAL.md` | Manual de uso |

La carpeta `datos` la crea y actualiza la propia página cuando tocas **Publicar cambios**. No la edites a mano.

## Cómo funciona el guardado

Los datos se guardan en el navegador de cada dispositivo. Para compartirlos, la página los publica en la carpeta `datos` del repositorio y los demás dispositivos los descargan al abrirla. No es en tiempo real: hay que publicar después de registrar y esperar cerca de un minuto. Los detalles están en `MANUAL.md`.

## Cómo actualizar la página

1. Entra al repositorio en GitHub.
2. Toca **Add file → Upload files**.
3. Sube el `index.html` nuevo con el mismo nombre y toca **Commit changes**.
4. Espera un minuto y recarga la página. Tus datos no se pierden, porque se guardan aparte del archivo.

## Seguridad

- Si el repositorio es público, cualquiera que encuentre los archivos de `datos` puede ver las ventas, los clientes y las deudas publicadas.
- El token de GitHub que usas en la pestaña **Admin** da permiso de escritura en el repositorio. No lo compartas ni lo pegues en chats.

## Tecnología

Una sola página HTML con JavaScript, sin servidor propio. Se publica con GitHub Pages. Las exportaciones usan SheetJS para Excel; las cotizaciones y recibos se generan como imágenes JPG.
