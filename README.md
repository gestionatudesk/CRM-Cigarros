# CRM Ventas

Página web para llevar el inventario, las ventas, las compras y los fiados de un negocio de cigarros. Funciona en el navegador del computador y del teléfono, y se puede instalar como app.

Dirección de la página: https://gestionatudesk.github.io/CRM-Cigarros/

## Qué hace

- **Resumen:** ventas y ganancia del día y del mes, inventario a costo y a precio de venta, ganancia estimada del inventario, cuentas por cobrar, productos por reponer con sugerido de compra y gráfico de los más vendidos. La tabla de mora incluye el flujo de caja promedio del cliente y resalta los días de mora: amarillo en tema claro entre 7 y 14 días, naranja en tema oscuro y rojo al superar 15 días.
- **Vender:** registra ventas por unidad, caja o brazo, con precio especial opcional (monto fijo o porcentaje de descuento), ventas de contado o fiadas. Si el flujo de caja promedio de un cliente es de 14 días o más, al intentar una venta fiada aparece una advertencia y se pide confirmación; las ventas de contado no se afectan. Los productos sin stock se distinguen en vinotinto en la lista; el stock y el precio del producto seleccionado se muestran resaltados. Cada venta recibe un código único. El recibo visual muestra quién registró la venta, quién la anuló si aplica y la fecha de pago de los fiados pagados.
- **Inventario:** productos con línea, sublínea, marca y tipo, costos, precios, IVA opcional del 16 %, ajustes de stock, semáforo de alertas, costo del stock calculado con el costo unitario actual por las unidades disponibles, ventana de últimos 10 movimientos por producto y exportación a Excel. En el Excel, todo el stock se expresa en la unidad mínima; el costo y el precio de venta son valores unitarios en dólares.
- **Compras:** registra compras de varios productos dentro de una misma factura, de contado o a crédito; crea productos nuevos y agrupa las facturas con "Ver registro". El detalle visual muestra quién registró o anuló la compra y, para créditos pagados, la fecha de pago. Las compras a crédito se pagan después desde Tesorería.
- **Clientes:** listado con código secuencial CLAR1-00001, búsqueda y edición. **Ver registro** abre un resumen con total y promedio de compra, balance, frecuencia, tiempo de pago, productos más comprados y productos sin recompra en más de 30 días; identifica a los clientes con flujo de caja promedio de 14 días o más como riesgo financiero y muestra una advertencia en su ficha. Los balances en cero se muestran con un guion. Incluye historiales de ventas y pagos con enlaces a sus comprobantes y carga de cinco registros adicionales por vez. Las notificaciones se pueden cerrar deslizándolas en el teléfono.
- **Deudores (antes Fiados):** deudas por cliente, abonos con ventana de registro y confirmación, tipos de pago, usuario que registró cada deuda y cada abono, y fecha de pago cuando el fiado queda pagado. Solo se muestran clientes con saldo pendiente; la edición de datos del cliente se realiza desde el módulo Clientes.
- **Tesorería:** total cobrado, ganancia cobrada, dinero para reposición de mercancía, dinero usado, reposiciones de dinero, saldos por tipo de pago y una leyenda que explica los colores naranja (más del 60 % usado) y rojo (más del 90 % usado). Si los gastos superan la ganancia disponible, el excedente se descuenta del fondo de mercancía y se muestra cuánto se utilizó. Incluye gráficos y filtros de periodo.
- **Tasas:** tasa oficial (BCV), tasa Binance y tasa de venta, con actualización automática.
- **Admin:** publica los datos en GitHub para verlos en otros dispositivos.
- **Exportar:** Excel en Inventario, Compras, Historial, Fiados y Tesorería; JPG de cotización en Vender. El historial separa fecha y hora, refleja el nombre actualizado del cliente e incluye el precio normal, el descuento en bolívares y el porcentaje aplicado.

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
