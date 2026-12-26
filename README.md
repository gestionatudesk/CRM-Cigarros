# CRM cigarros personal

Aplicación web para controlar ventas, inventario, compras, clientes, fiados y tesorería de un negocio de cigarros. Funciona en computadora y teléfono, y puede instalarse como app.

## Módulos

- **Resumen:** ventas, ganancias, inventario, cuentas por cobrar, reposición y productos más vendidos.
- **Vender:** ventas por unidad, caja o brazo; descuentos; contado o fiado; recibos y anulaciones.
- **Inventario:** productos, costos, precios, IVA, ajustes, movimientos y exportación.
- **Compras:** facturas de varios productos, contado o crédito y recepción de mercancía.
- **Clientes:** ficha, historial, balance y comportamiento de pago.
- **Deudores:** fiados, abonos e historial de pagos.
- **Tesorería:** cobros, gastos, reposiciones, saldos y reportes.
- **Tasas:** tasa oficial, Binance y tasa de venta.
- **Admin:** usuarios, datos del negocio y clasificaciones.
- **Exportaciones:** Excel y comprobantes/formatos de impresión.

## Sincronización automática

El CRM principal utiliza un proyecto Supabase independiente llamado **CRM cigarros personal**. No comparte base de datos con el CRM de pruebas ni con el CRM administrador.

- Los registros se guardan en Supabase al momento de registrarlos o editarlos.
- Los dispositivos conectados consultan cambios automáticamente cada 5 segundos y también al recuperar el foco o la conexión.
- Si un dispositivo pierde internet, conserva los cambios localmente en una cola pendiente. Al reconectar, el usuario debe iniciar sesión para enviarlos.
- Los registros se identifican por colección e ID para evitar duplicaciones.
- Las eliminaciones se conservan como tombstones para impedir que registros antiguos reaparezcan.
- La sincronización no depende de publicar JSON ni de un token de GitHub.

## Migración inicial y respaldo

Se migraron 238 registros activos de los archivos JSON originales: 75 ventas, 10 clientes, 15 gastos, 13 reposiciones, 9 productos, 105 movimientos, 6 compras y 5 configuraciones. También se conservaron 77 identificadores eliminados y 11 equivalencias de IDs.

Las copias de respaldo de los tres archivos originales están guardadas en la tabla privada `crm_migration_backup` del proyecto Supabase. Los campos de contraseña en texto plano se eliminaron; se mantienen únicamente los hashes.

## Seguridad

- Las tablas tienen Row Level Security activado y no conceden acceso directo a los roles públicos.
- La aplicación se comunica mediante una Edge Function que valida el usuario y la contraseña y entrega una sesión temporal.
- La clave secreta de Supabase permanece en el servidor; nunca se incluye en el HTML público.
- Las contraseñas no se almacenan en texto plano en los datos nuevos.

## Publicación

La aplicación se publica mediante GitHub Pages:

https://gestionatudesk.github.io/CRM-Cigarros/

Los datos operativos ya no deben publicarse en la carpeta `datos` del repositorio. La sincronización y el respaldo viven en Supabase.
