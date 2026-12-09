# Cambios

## V1.1.0 — mejoras de compras, inventario y clientes

### Correcciones
- El valor del inventario a costo suma el costo del stock disponible y evita mostrar importes negativos.
- En el inventario se distingue el costo total del stock de la venta potencial de ese stock.
- La exportación del historial de ventas separa fecha y hora, muestra el nombre actualizado del cliente y organiza el detalle por producto, presentación y cantidad.
- La cotización se descarga como imagen JPG con el mismo diseño visual del recibo.

### Nuevas funciones
- Compras: permite agregar varios productos existentes a una misma factura y distribuir el pago entre sus líneas.
- Clientes: nuevo módulo con código secuencial CLAR1-00001, datos editables y estado activo/inactivo.
- Los clientes inactivos no aparecen al registrar ventas.
- El CRM bloquea la eliminación de clientes que tengan ventas o pagos asociados y pide confirmación antes de eliminar clientes sin movimientos.
- Productos: nuevo indicador de IVA del 16 %. Los productos anteriores quedan sin IVA por defecto; el impuesto se aplica a los precios de venta de los productos marcados.
- Excel de inventario: formato reducido a producto, tamaño, presentación, stock, costo, porcentaje de ganancia, precio de venta, línea, sublínea, marca y tipo.

### No incluido en esta versión
- Suscripciones.
- Cambios de seguridad del servidor o del almacenamiento público. La visualización de claves se mantiene sin cambios, según lo acordado, y queda pendiente revisar la protección de los datos publicados.
