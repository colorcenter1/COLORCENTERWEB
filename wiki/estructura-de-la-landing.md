---
tipo: estructura-de-pagina
estado: implementada-localmente
creado: 2026-11-10
actualizado: 2026-11-30
tags: [landing, estructura]
fuentes: [../PLAN%20TRABAJO.md, ../landing/src/App.tsx]
---
# Estructura de la landing

Estructura aprobada en `PLAN TRABAJO.md` e implementada el 2026-11-10. El propietario aprobó la composición visual (fondos claros, azul de marca, tipografía Archivo, abanico de 20 tonos). La revisión anterior del prototipo queda en el historial de Git (etiqueta `antes-del-rediseno`).

| Orden | Sección | Contenido | Archivo |
|---|---|---|---|
| 1 | Encabezado | Logo, Productos, Simulador, Cómo comprar, Ubicación, WhatsApp; menú móvil | `layout/SiteHeader.tsx` |
| 2 | Portada | Imagen ilustrativa de pintor con pistola y velo claro, «¡Bienvenido!» amarillo y «COLORCENTER» blanco, unido, centrado y más grande; botones de vidrio «Consultar productos» y «Probar colores» con salto al cursor; zoom lento continuo (se desactiva con movimiento reducido) | `hero/Hero.tsx` |
| 2b | Paleta orientativa | Abanico gráfico ampliado de 20 tonos, separado de la bienvenida para funcionar como segundo bloque visual | `hero/Hero.tsx`, `hero/ChipFan.tsx` |
| 3 | Simulador | Izquierda: carrocería encima del visor 3D y, debajo, «Consultar este color por WhatsApp» y aviso de vista aproximada. Derecha: solo color (paleta en dos columnas de tres familias, color libre y selección) | `simulator/` |
| 4 | Productos | Vitrina en seis categorías con los ocho productos confirmados, su uso y botón «Consultar» propio; la categoría destacada ahora incluye una foto de envases aportada por el propietario, pendiente de confirmar vigencia y autorización | `sections/Products.tsx`; foto copiada desde `Docs/disolvente/s.w.jpg` a `public/products/` |
| 5 | Asesoría | Qué compartir al consultar; aclara que la aplicación depende del cliente o su pintor | `sections/Advice.tsx` |
| 6 | Cómo comprar | Consultar → confirmar precio/disponibilidad → recoger en sede | `sections/HowToBuy.tsx` |
| 6b | Testimonios | Carrusel accesible de cinco testimonios: avanza uno cada 20 s, con pausa, flechas y puntos; se detiene al pasar el cursor o enfocar. **Textos de referencia** en `src/data/testimonials.ts`, pendientes de sustituir por testimonios reales autorizados | `sections/Testimonials.tsx` |
| 7 | Preguntas | Seis respuestas limitadas a lo acordado, incluida la aclaración de que no se prestan servicios | `sections/Faq.tsx` |
| 8 | Ubicación | Dirección de la ficha de Maps, mapa de Google incrustado (carga diferida), enlace exacto, WhatsApp y cierre | `sections/Location.tsx` |
| 9 | Pie | Contacto, navegación y aclaraciones; sin enlaces legales porque aún no existen | `layout/SiteFooter.tsx` |

Además, en móvil hay un botón fijo «Consultar por WhatsApp».

## Contenido gráfico

- El cartel aportado se usó como referencia de paleta; no reemplaza el archivo de logo del encabezado porque es una composición panorámica con logos de proveedores.
- La foto de envases seleccionada está en la categoría destacada del catálogo. Las imágenes de tazas y camisetas son mockups, no fotos confirmadas de artículos a la venta, por lo que no se publicaron.
- La foto de portada es ilustrativa de Pexels (Gustavo Fring), no una fotografía propia del equipo. La paleta ocupa un bloque visual independiente debajo de la bienvenida. Consultar [[documentos-y-activos]] para el inventario y pendientes de autorización.
