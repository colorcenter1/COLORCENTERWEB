---
tipo: estado
estado: vigente
creado: 2026-11-06
actualizado: 2026-11-30
tags: [proyecto, estado]
fuentes: [../PLAN%20TRABAJO.md, ../landing/package.json, ../landing/README.md, ../landing/src/App.tsx]
---
# Estado del proyecto

## Despliegue de revisión (2026-11-30)
- Se publicó la versión completa de `landing/` en un proyecto Vercel independiente, `color-center-web-preview`, porque la cuenta disponible no contenía el proyecto original. URL pública: `https://color-center-web-preview.vercel.app/`.
- Vercel indicó `READY`; se abrió la página en navegador sin iniciar sesión y comprobó HTTP 200, la bienvenida actual, enlaces WhatsApp con el nuevo número y carga HTTP 200 de una imagen de promoción y una imagen de catálogo. El sitio conserva `X-Robots-Tag: noindex, nofollow`.
- Este proyecto **no reemplaza** `color-center-landing.vercel.app`, que permanece intacto. La vinculación automática con GitHub no se completó por falta de conexión GitHub en esta cuenta; los siguientes cambios requerirán un despliegue manual. La cuenta Hobby no permitió caducidad automática para el proyecto.
- Compilación y prerender correctos; advertencia de chunk 3D mayor a 500 kB. No se ejecutaron pruebas. `Docs/` no se incluyó.

## WhatsApp de contacto actualizado (2026-11-30)
- El propietario reemplazó el número oficial por `+57 318 387 4667`. Se actualizó el dato central usado por botones, mensajes y versión sin JavaScript, y las expectativas de URL.
- El número ya está en la versión pública de revisión. Build y prerender completados; pruebas no ejecutadas.

## Ajuste tipográfico de la bienvenida (2026-11-30)
- El titular ahora separa visualmente «¡Bienvenido!» y «COLORCENTER»: saludo amarillo; nombre unido, mayúsculo, blanco y de mayor tamaño.
- «Consultar productos» y «Probar colores» usan botones de vidrio translúcido con rebote breve al pasar el cursor. Se conserva la reducción de movimiento.
- Build y prerender completados; aviso existente de chunk 3D sobre 500 kB. Revisión visual local pendiente. Sin publicación remota.

## Ajustes visuales de la bienvenida (2026-11-30)
- Se centró y amplió el titular sobre la imagen; se añadió un velo blanco translúcido suave y se conservaron contraste y lectura mediante una capa azul tenue.
- Las opciones «Consultar productos» y «Probar colores» ahora comparten el mismo diseño y ocupan columnas iguales. Las muestras del abanico se elevan al pasar el cursor en equipos compatibles; se respeta `prefers-reduced-motion`.
- `npm.cmd run build` y prerender completaron correctamente; sigue el aviso de chunk 3D sobre 500 kB. `git diff --check` correcto. Vista previa visual revisada en móvil a través de `http://localhost:3002/`. Sin publicación remota.

## Portada y movimiento de interfaz (2026-11-30)
- La portada local muestra la imagen ilustrativa existente del pintor con pistola, el mensaje grande «¡Bienvenido a Color Center!» y dos acciones principales. La imagen tiene zoom lento alternado de 32 segundos; se desactiva si el visitante prefiere movimiento reducido.
- El abanico de 20 tonos se separó debajo como segundo bloque visual. Tarjetas de productos/categorías y opciones de la guía se elevan suavemente al pasar el cursor en equipos con ratón; el efecto no se fuerza en pantallas táctiles.
- `npm.cmd run build` compiló y prerenderizó correctamente, con el aviso habitual de fragmento 3D superior a 500 kB. No se ejecutaron lint ni pruebas. Vista previa local: `http://127.0.0.1:3001/`; el navegador integrado agotó el tiempo de espera, así que la revisión visual no queda confirmada. Sin publicación remota.

## Carrusel promocional y publicación (2026-11-30)
- Se prepararon tres artes verticales 1080 × 1350 para redes, con logo y paleta Colorcenter, copy gancho, beneficios basados en fichas de Baslac 40-10/40-40 y Autolack PUR DTM, y un espacio vacío para escribir precios. PNG listos y SVG editables: `entregables/carrusel-rendimiento/`; copia servida desde `landing/public/promos/carrusel-rendimiento/`.
- Paquete descargable: `entregables/carrusel-rendimiento-ColorCenter.zip`. La web conserva también las modificaciones acumuladas del catálogo, paleta y simulador.
- `npm.cmd run build` completó correctamente el 2026-11-30; Vite avisó que un fragmento JavaScript supera 500 kB. No se ejecutaron lint ni pruebas.
- Publicación remota pendiente: Vercel CLI no está instalada y no fue posible obtenerla porque el entorno no resolvió `registry.npmjs.org`. La sesión de navegador no permitió verificar el panel de Vercel. El sitio publicado anteriormente no se modificó; no se cambió dominio ni se creó una publicación nueva.

## Actualización local del catálogo y simulador (2026-11-26)
- El catálogo comparativo ahora incluye resúmenes breves Autolack sustentados por las fichas recibidas: Entonadores PS, esmaltes PUR DTM y epóxicos industriales, masilla poliéster, fondos monocomponentes/epóxicos, Diluyente PUR ATL y catalizadores con sistema identificado.
- Barniz Express/Plus se muestran como referencias con ficha propia pendiente. No se agregaron fotos Autolack de productos sin correspondencia técnica verificada ni se copiaron nuevas imágenes a `landing/public/`.
- En el simulador se reforzó el brillo rojo y el tamaño vertical de las luces traseras del vehículo 3D genérico; ahora se distinguen mejor al girar hacia atrás.
- Vista previa local activa: `http://127.0.0.1:3001/`. Verificación visual manual en el navegador integrado, a ~506 px de ancho; no se revisó escritorio en esta actualización. Compilación, lint y pruebas no ejecutadas.

## Catálogo visual y portada (2026-11-26)
- Se amplió la columna del abanico cromático en escritorio para ocupar más del espacio superior derecho; en pantallas estrechas la portada conserva una sola columna.
- Se copiaron a `landing/public/catalog/` tres imágenes Baslac (20-24, 40-10 y 40-40) y cuatro recortes de tarjetas Autolack (PUR DTM, epóxico industrial, masilla poliéster y Diluyente PUR ATL), cada una enlazada a una ficha técnica de la misma familia/producto. Las copias públicas son selectivas; Docs conserva los originales.
- Se publicaron copias de cuatro fichas Autolack emparejadas. Baslac apunta a fichas oficiales de BASF/Baslac (sitio EMEA), porque no se recibieron PDFs Baslac en Docs. No se agregaron imágenes Sherwin-Williams al no validar ficha coincidente.
- Se retiró de `landing/public/` la antigua foto de tres envases sin fichas coincidentes; su original permanece en Docs. En la sección destacada se usa ahora una foto ilustrativa de aplicación con licencia Pexels.
- Revisión visual manual en navegador: portada revisada a 1366 px y catálogo en móvil a 390 px; se corrigió el ajuste de productos sin imagen. Build, lint y pruebas no ejecutadas; no hubo publicación remota.

## Revisión de archivos Autolack (2026-11-26)
- Inventario recursivo: 114 PDF y 42 PNG en Docs, incluidos 114 PDF y 33 capturas en `Docs/autolack/`. Los PDF Autolack forman 20 grupos de contenido idéntico; 41 archivos de poliéster son copias de la ficha “Entonadores PS”, no 41 fichas distintas.
- **Instrucción expresa del propietario:** no subir a la web imágenes que no tengan su ficha técnica correspondiente. Ninguna imagen nueva de Autolack, baslac ni Sherwin-Williams se copió a `landing/public/`. Imágenes sin correspondencia se excluyen hasta recibir una ficha correcta.
- Se detectó discrepancia de proporción en `CATALIZADOR HS.pdf`; no publicar esa recomendación hasta aclaración. Se identificaron PDFs con títulos internos que no corresponden a nombres como Wash Primer y Autoimprimante Gris.
- Consultar [[documentos-y-activos]] para el inventario y exclusiones, y [[catalogo-por-marcas]] para las reglas del catálogo.
## Rediseño según el plan de trabajo (2026-11-10)

- **Implementado localmente:** rediseño completo de la landing siguiendo `PLAN TRABAJO.md`. Estructura: encabezado → portada → simulador → productos y categorías → asesoría → cómo comprar → preguntas → ubicación y contacto → pie. Ver [[estructura-de-la-landing]].
- **Retirado del sitio:** testimonios de muestra, usuarios «en línea», panel de analíticas, botones Auto/Móvil/Escritorio, checklist técnico, cambio de tema, calculadora de cantidades, mapa ilustrativo y rótulo «Waze», faros, techo bitono y simulación de latas, y toda mención a Sherwin-Williams como distribuidor (no confirmada).
- **Simulador:** la biblioteca 3D no se descarga hasta pulsar «Probar colores». Vehículos sedán, hatchback y pickup **modelados por código para Color Center** (sin marcas ni licencias de terceros), a petición del propietario tras descartar los modelos gratuitos disponibles; aspecto aprobado por el propietario el 2026-11-10. Veinte tonos orientativos, color libre con HEX validado, giro con arrastre o botones, selección conservada al cambiar de carrocería, alternativa estática si falla el 3D y consulta por WhatsApp con carrocería y color.
- **Versión recuperable:** commit `4685827` con etiqueta local `antes-del-rediseno` (estado previo al rediseño, sin `Docs/`, dependencias ni compilados).
- **Ejecución:** Node 24.18.0, npm 12.0.2 vía `npm.cmd`. Servidor de desarrollo en http://127.0.0.1:3000/ y vista previa de producción en http://127.0.0.1:4173/ (`npm.cmd run preview`).

## Verificación local realizada (2026-11-10)

- **Compilación y tipos:** `npm.cmd run lint` y `npm.cmd run build` (con prerender) correctos. `npm.cmd test`: 16 pruebas unitarias aprobadas.
- **Pesos (compilación de producción):** carga inicial ≈ 433 KB sin comprimir (HTML 39 KB, JS 252 KB, CSS 24 KB, fuente 90 KB, logo 28 KB); transferido medido ≈ 207 KB. Descarga adicional del simulador ≈ 575 KB sin comprimir / 146 KB transferidos, sin archivos de modelo. Objetivos del plan: 1 MB y 2 MB.
- **Rendimiento (local, 390 × 844, red 150 ms/1,6 Mbps, CPU 4×, 3 cargas):** LCP 0,76–1,20 s; CLS 0,037; activación del simulador 3,3 s. Medición local, no equivale a datos de campo.
- **Diseño:** 320, 360, 390, 768 y 1440 px sin desplazamiento horizontal. Revisión visual en escritorio y móvil.
- **Accesibilidad:** orden de tabulación con enlace «Saltar al contenido», foco visible (3 px), radios navegables con flechas, preguntas con teclado, menú móvil con `aria-expanded` y cierre con Escape, zoom permitido, `prefers-reduced-motion` desactiva la animación del abanico y el desplazamiento suave. Contrastes de los pares principales entre 6,0:1 y 13,3:1.
- **Simulador:** tres carrocerías, paleta, color libre (HEX inválido muestra error), conservación de la selección, giro, y alternativa ante descarga bloqueada y ante WebGL no disponible; la paleta y WhatsApp siguen funcionando.
- **Enlaces:** todos los de ubicación apuntan a `https://maps.app.goo.gl/p52X8eboDhx3h83GA`; todos los de WhatsApp a `wa.me/573004426477`, con `rel="noopener noreferrer"`. No se enviaron mensajes.
- **SEO:** HTML inicial con H1, categorías, preguntas, dirección y aviso de color; JSON-LD `Store` válido solo con datos confirmados. Script de la skill SEO ejecutado sobre `dist/index.html`: canónica pendiente.
- **Consola:** sin errores en uso normal.

## Publicación

- **No publicado.** Sin push, dominio, DNS ni costos. Canónica, `og:url`, imagen social y sitemap pendientes del dominio real.

## Ajustes tras la revisión del propietario (2026-11-10)

- **Simulador:** cuatro ruedas independientes (cada una con su propio paso de rueda; antes un cilindro atravesaba el vehículo de lado a lado); hatchback con frente 16 cm más corto; pickup con frente 24 cm más corto y cabina doble más larga (zona de pasajeros traseros ampliada); el selector de color libre ya no se cierra al arrastrar (antes el campo se reconstruía con cada cambio).
- **Productos:** vitrina con los ocho productos confirmados, su uso y consulta individual por WhatsApp.
- **Ubicación:** mapa de Google Maps incrustado; muestra el marcador «Color Center» en Cl. 21 #17-96. Se carga al acercarse a la sección.
- **Verificado localmente:** tipos, 16 pruebas, compilación, sin descargas 3D ni externas en la carga inicial, mapa cargado al llegar a la sección (escritorio y móvil), arrastre simulado del selector de color sin desmontar el campo, conservación del color al cambiar de carrocería, 360–1440 px sin desplazamiento horizontal, sin errores de consola. El selector nativo de color debe confirmarse también con el ratón o el dedo en tu navegador: la prueba automática simula el arrastre.

## Ajustes y despliegue (2026-11-11)

- **Hecho:** simulador reorganizado (carrocería arriba, WhatsApp debajo, color a la derecha); paleta 3+3 con tamaño de muestra adaptado a la columna; carrusel de cinco testimonios de referencia (20 s, pausa y controles accesibles). `.claude/launch.json` permite relanzar los servidores `landing-dev` (3000) y `landing-preview` (4173).
- **Verificado localmente:** tipos, 17 pruebas, compilación con prerender; paleta en una línea por familia de 320 a 1920 px; sin desplazamiento horizontal de 320 a 1440 px; carrusel avanza a los 20 s exactos (reloj simulado), se pausa al pasar el cursor y con el botón; simulador en producción local con mensaje de WhatsApp correcto; sin descargas 3D ni externas en la carga inicial; sin errores de consola.
- **Vercel:** `landing/vercel.json` y `.vercelignore` preparados (compilación con prerender, cabeceras `noindex`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`). La CLI 65.14.0 falló en Windows al crear enlaces simbólicos para compilar localmente; se desplegó la salida ya verificada con `--prebuilt --temporary`. El despliegue anónimo quedó listo pero **devuelve 403 a todos los navegadores** y caduca en 1 h sin reclamar: no sirve como enlace para el cliente. Falta desplegar en la cuenta del propietario.
- **Desplegado (provisional), 2026-11-11:** https://color-center-landing.vercel.app, proyecto `color-center-landing` en la cuenta Vercel del propietario, con la compilación ya verificada (`--prebuilt --prod`). Comprobado desde un navegador sin sesión: HTTP 200, cabecera `X-Robots-Tag: noindex, nofollow`, título y H1 correctos, simulador 3D funcional, 5 testimonios, mapa de Google, sin desplazamiento horizontal en 390 px y sin errores de consola. No hay dominio propio ni conexión con GitHub. El despliegue anónimo previo (403) queda sin uso y caduca solo.
- **Repositorio, 2026-11-11:** `main` sincronizado con `origin/main` (último commit del rediseño `9c01d72`). En espera de la validación del cliente.
- **Sincronización, 2026-11-19:** se descargaron y aplicaron en `main` los ocho commits remotos hasta `5bb926b`, incluido el proyecto actual en `landing/`. Las modificaciones locales de wiki y `.gitignore` se conservaron; `Docs/` permanece fuera de Git. El commit local `7d1c4b9` guarda los cambios de activos y memoria; la rama está un commit por delante del remoto, sin push.
- **Material gráfico, 2026-11-19:** se revisaron 14 archivos locales de `Docs/`. Se copió únicamente `Docs/disolvente/s.w.jpg` a `landing/public/products/productos-de-pintura.jpg`; el resto permanece como fuente original. Se ajustaron dos acentos CSS a colores del cartel de marca.
- **Verificación del cambio:** `git diff --check` sin errores y `Docs/` confirmada excluida por `.gitignore`. `npm.cmd run lint` no pudo ejecutarse porque `tsc` no está disponible; `npm.cmd ci` se bloqueó al intentar retirar una carpeta parcial protegida por Windows. Build, revisión visual en navegador y prueba funcional pendientes. No se publicó la actualización.
- **Contacto, 2026-11-19:** el propietario confirmó `+57 300 442 6477` como WhatsApp oficial. Inspección estática: los enlaces usan el número centralizado y los mensajes de producto/color incluyen su selección. Prueba real desde móvil aún pendiente.

## Catálogo y simulador 3D (2026-11-19)
- **Implementado en el código local:** catálogo interactivo de Sherwin-Williams, baslac e Industrias Autolack S.A.S. de Colombia, con categorías solicitadas (pinturas, barnices, masillas, primers, lijas/abrasivos y disolventes), datos oficiales y enlaces fuente por bloque. El propietario confirmó Autolack (opción 2). Las líneas que no aparecen en fuentes oficiales se muestran como no confirmadas.
- **Fotos:** se añadió `landing/public/catalog/proceso-pintura-ilustrativo.jpg` (Pexels, Gustavo Fring, gratuita según página oficial), revisada visualmente y presentada como ilustración de proceso, no como producto de marca. Crédito en `landing/public/catalog/CREDITOS.md`.
- **Simulador:** propietario escogió modelo realista genérico. Se integró `landing/public/models/khronos-car-concept.glb`, licencia CC BY 4.0, bajo demanda. Se enlaza crédito visible y el código recolorea materiales exteriores, esconde nodos de placa/emblema nombrados y conserva giro. El GLB pesa 11.78 MB; descarga solo al activar el 3D.
- **Paleta:** seis colores de CESVI 2023 en reparaciones colombianas aparecen primero; proporciones y límites están documentados en [[referencias-de-colores-automotrices]].
- **Verificación actual:** `npm.cmd run lint` y `npm.cmd run build` intentados; ambos se detienen porque `tsc` y `vite` no están disponibles en `landing/node_modules`. No se reinstalaron herramientas. No hay compilación ni revisión visual del cambio confirmada; no está publicado.
- **Ampliación del catálogo, 2026-11-19:** propietario confirmó que Color Center vende familias 1–4 (catalizadores/endurecedores/aditivos, auxiliares/limpiadores, pulido, aerosoles/herramientas); se incorporaron a las tres marcas según disponibilidad declarada por cada fuente oficial. Añadido filtro por categoría en la interfaz. La línea madera/industrial/epóxica sigue por confirmar.
- **Comparación entre marcas, 2026-11-19:** propietario eligió ver una categoría en las tres marcas a la vez y solicitó resúmenes de función. La vista presenta tres tarjetas para la familia seleccionada, región de fuente, productos publicados, función sintetizada, enlace oficial y consulta WhatsApp. Si la fuente no lista una línea, la tarjeta lo indica.
- **Git (2026-11-19):** rama `main` sincronizada con `origin/main`; el último registro de sincronización está en [[log]]. Se subieron los cambios de landing y wiki a `https://github.com/colorcenter1/COLORCENTERWEB`. `Docs/` y los seis archivos sin seguimiento de `PLAN DE MEJORA/06-color-center-valledupar/` no se subieron.

## Herramientas ligeras para elegir y cotizar (2026-11-19)
- **Implementado en código local:** guía de tres decisiones que filtra el catálogo por tipo de trabajo, categoría y marca; lista temporal para agregar/quitar productos y preparar una sola cotización por WhatsApp; campo opcional de código de pintura en el simulador, prellenado en la consulta por WhatsApp. La persona puede adjuntar una foto desde WhatsApp. No se almacena la lista ni se recopilan datos personales adicionales.
- **Alcance:** WhatsApp sin pago, cuenta, automatización o inventario conectado. Precios, existencias, presentación y compatibilidad se confirman con el asesor. Decisión del propietario en [[decisiones]].
- **Comprobación:** `git diff --check` inicial sin errores. Falta build/lint, revisión visual y funcional en navegador; las dependencias locales `vite`/`tsc` no están disponibles según la revisión previa del mismo día.

## Vista previa local (2026-11-19)
- Se instalaron las 82 dependencias declaradas en `landing/package-lock.json` con `npm.cmd ci --no-audit --no-fund`; no se modificó el bloqueo.
- Servidor Vite iniciado y listo en `http://127.0.0.1:3000/` (`npm.cmd run dev`, desde `landing/`). Dejar abierta la sesión del servidor para mantenerlo activo; se detiene con Ctrl+C en esa terminal.
- El navegador integrado no pudo conectarse a la dirección local y devolvió `ERR_CONNECTION_TIMED_OUT`; la herramienta de control del Chrome de escritorio no pudo determinar su URL y detuvo su uso. Por ello no se confirma revisión visual. Se puede abrir la dirección anterior desde Chrome/Edge en el mismo computador.
- **Corrección:** el primer proceso quedó aislado y el puerto no aceptaba conexiones. Se reinició Vite fuera del aislamiento de red, enlazado solo a `127.0.0.1:3000` (no expuesto a la red local). `curl.exe` confirmó respuesta HTTP y la página se abrió en el navegador integrado. Captura visible verificada en viewport estrecho (~504 px); queda pendiente la revisión de escritorio y las interacciones completas.

## Promoción Colorcenter (2026-11-20)
- Se editó el archivo de referencia original para conservar los productos, envases, marcas, composición, textos y precio; se sustituyó únicamente el nombre principal PaintColor por Colorcenter. Activo final: `landing/public/promos/combo-colorcenter.png`, PNG de 1080 × 1182.
- El propietario aclaró que maneja los mismos productos y pidió mantener Sherwin-Williams. La pieza no se publicó; confirmar precio y disponibilidad antes de difundirla si cambian.

## Carrusel promocional Colorcenter (2026-11-20)
- Se prepararon tres piezas verticales PNG individuales de 1080 × 1350: `landing/public/promos/combo-colorcenter-01.png`, `-02.png` y `-03.png`. Se usó el wordmark oficial recortado del cartel/logo de Colorcenter y la paleta azul marino, azul, amarillo y blanco; diseño limpio y coherente entre láminas. Revisión visual a tamaño completo completada.
- El contenido y precio de $160.000 siguen la indicación del propietario. Las fotos de envases/productos se derivaron de la referencia que adjuntó; verificar que presentación y etiqueta correspondan al inventario real. No publicado.
- Fuentes oficiales consultadas: [Barniz 8937](https://www2.sherwin-auto.com.br/produtos/vernizes/vernizes-alta-performance/verniz-alto-solidos-8937/), [Ultra 7000](https://www.sherwin-auto.com.br/produtos/tintas/tintas-base-poliester/ultra-7000-ultrabase/) y [Pano Pega Poeira SW](https://www.sherwin-auto.com.br/produtos/equipamentos-e-acessorios/equipamentos-e-acessorios-preparacao-e-pintura/pano-pega-poeira-sw/).
- La página oficial consultada para thinner es 454; el arte conserva “Disolvente 450” por indicación del propietario. Confirmar referencia exacta y disponibilidad antes de publicar.
