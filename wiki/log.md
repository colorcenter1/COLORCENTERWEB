---
tipo: registro
estado: vigente
creado: 2026-11-06
actualizado: 2026-11-10
tags: [log, mantenimiento]
fuentes: [../AGENTS.md, ../landing/package.json, ../landing/src/data/mockData.ts]
---
# Registro

## [2026-11-06] inicio | Configuración del agente y lectura inicial
- Se inspeccionó la estructura del proyecto, scripts/dependencias y páginas/componentes relevantes.
- Se identificó una landing React/TypeScript/Vite de Color Center Automotriz Valledupar; contenido empresarial aún provisional por falta de fuentes en `Docs/`.
- Se confirmó `Docs/` vacía, ausencia visible del ZIP, del lockfile y de repositorio Git. Node y Git disponibles; npm no disponible.
- Se inspeccionó visualmente el PNG usado como logo. Los demás activos AI Studio quedaron catalogados como pendientes de inspección.
- No se editó el sitio ni se instalaron dependencias. Compilación, vista previa, pruebas funcionales y publicación no realizadas.
- Consultar [[estado-del-proyecto]], [[empresa]], [[documentos-y-activos]] y [[pendientes]].

## [2026-11-06] configuración | Memoria persistente inicial
- Se crearon `AGENTS.md` y las páginas requeridas en `wiki/`, con afirmaciones de negocio marcadas provisionales cuando solo aparecen en el código.
- Se catalogaron fuentes y activos observados; se dejó la carpeta `Docs/` lista para recibir originales. No se modificaron originales ni se copiaron activos a publicación.
- Se añadió a `.gitignore` la carpeta de temporales `.aistudio/artifacts/**/.tempmediaStorage/`.
- No se pudo ejecutar el sitio: `npm` no está disponible y no hay lockfile. No se hizo commit: el directorio no es repositorio y no se estableció una línea base del código existente.
- No se hizo cambio visual en la landing porque no se solicitó uno específico; la mejora sugerida quedó pendiente de elección.
- Consultar [[index]], [[estado-del-proyecto]], [[empresa]], [[documentos-y-activos]], [[decisiones]] y [[pendientes]].

## [2026-11-06] conexión | Repositorio privado
- Se autenticó en GitHub mediante el navegador y se verificó que `colorcenter1/COLORCENTERWEB` es privado y está vacío.
- Se inicializó Git local en `main` con la identidad local indicada por el propietario.
- Se revisó el conjunto candidato: archivos del sitio, configuración, wiki y recursos públicos necesarios; `.aistudio/`, temporales y archivos `.env` reales no se incluyeron. La búsqueda de patrones comunes de credenciales no encontró coincidencias; `.env.example` tiene un marcador de ejemplo.
- Se creó el commit inicial `1521ad1` (`Conectar landing de Color Center`), se agregó `origin` y se subió `main` a GitHub.
- La página del repositorio se recargó y muestra `main`, archivos del sitio, `wiki/`, el README y la etiqueta Privado. El contenido del remoto coincide con el commit inicial.
- El repositorio quedó vinculado localmente y la rama `main` sigue `origin/main`.
- Consultar [[estado-del-proyecto]] y [[pendientes]].

## [2026-11-06] análisis | Plan de mejora para carrito
- Se leyeron los archivos del plan en `PLAN DE MEJORA/06-color-center-valledupar/`, incluida la guía de skills, la validación y los dos ZIP proporcionados (solo inventario de su contenido; sin extraer ni instalar).
- Se inspeccionó el catálogo, tipo de producto y navegación móvil. La página no tiene carrito: cada producto inicia una consulta por WhatsApp. No hay catálogo general en `Docs/`, precios estructurados, inventario, backend ni pagos conectados.
- Se consultó la fuente oficial de Three.js; es una biblioteca 3D, y la ficha de validación del proyecto la considera no necesaria. Se dejó como pregunta si el cliente quiso decir Three.js o una herramienta distinta.
- Se creó `PLAN DE MEJORA/06-color-center-valledupar/plan-carrito.md` con alcance provisional recomendado (lista de cotización por WhatsApp), pasos, implicaciones de pagos y cinco preguntas decisivas.
- No se modificó la interfaz ni se añadieron dependencias: pagos, precios, stock, variantes y entrega aún no están definidos. La guía de skills fue revisada, pero no se instalaron skills.
- Consultar [[pendientes]] y [Plan del carrito](../PLAN%20DE%20MEJORA/06-color-center-valledupar/plan-carrito.md).

## [2026-11-06] alcance | Carrito WhatsApp y visualización 3D
- El propietario confirmó: cotización por WhatsApp sin pago en la página; el asesor confirma precio y disponibilidad; recogida en sede.
- El propietario indicó que desea Three.js para visualizar productos dentro del carrito. Se planifica un visor 3D, separado de la lógica de carrito que seguirá en React/TypeScript.
- A petición del propietario, se aplazó la pregunta sobre categorías/productos hasta que disponga del catálogo. Quedan por confirmar el WhatsApp/dirección de recogida y por aportar modelos 3D propios/autorizados; no se encontraron modelos 3D en el inventario actual.
- Se actualizó el plan y la wiki. No se cambió la landing ni se instaló Three.js o skills; falta disponer del catálogo/activos y npm para pasar a implementación/verificación.
- Consultar [[decisiones]], [[pendientes]] y [Plan del carrito](../PLAN%20DE%20MEJORA/06-color-center-valledupar/plan-carrito.md).

## [2026-11-10] continuidad | Skills locales y estructura
- Se leyeron las instrucciones de `AGENTS.md`, índice, estado y páginas pertinentes, además de `plan-mejoras.md` y `instalar-skills.md`.
- Se validaron las rutas y metadatos de los ZIP de skills; se instalaron copias completas de `seo-organico-ia` y `tratamiento-datos-landing` en `.agents/skills/`, sin modificar sus ZIP fuente. Se revisaron los SKILL.md y el script SEO, que solo lee archivos; el script no se ejecutó.
- Se confirmó Node `v26.13.0`, npm `11.20.0` vía `npm.cmd`; faltan dependencias (`node_modules`) y lockfile, por lo que no se abrió vista previa ni se compiló.
- Se marcó el Paso 1 como revisado. El Paso 0 sigue parcial por las tres skills de diseño externas pendientes. Se documentó el orden actual y una propuesta de estructura en [[estructura-de-la-landing]]; no se editó la página, a la espera de aprobación.
- El propietario informó que subirá material gráfico dentro de 72 horas desde el 2026-11-10. Revisar e inventariar `Docs/` cuando aparezca; no usar imágenes de muestra mientras tanto.
- Consultar [[estado-del-proyecto]], [[documentos-y-activos]], [[pendientes]] y [[estructura-de-la-landing]].

## [2026-11-10] verificación | Reorganización y vista previa local
- Se revisaron Git, instrucciones, wiki y Docs recursivamente. Se confirmó por hashes que los archivos trasladados por el propietario a `landing/` conservaban su contenido. No se revirtieron movimientos ni se prepararon commits.
- Se inspeccionó `Docs/Logo.jpg` (JPEG 150 × 150) y se catalogó; original intacto, sin copiarlo a la web. Se registró que los ZIP/guía del plan ya no aparecen en sus antiguas rutas.
- La instalación requirió acceso de red fuera del aislamiento y detectó un conflicto previo entre Vite 8 y esbuild 0.25. Se actualizó esbuild a `^0.28.2`, se instalaron 179 paquetes y se generó `landing/package-lock.json`.
- Se conservaron las exclusiones Git en la raíz; se actualizaron instrucciones de ejecución y rutas de la wiki para `landing/`. No se modificó la interfaz ni el contenido empresarial.
- Compilación (`npm.cmd run build`) y tipos (`npm.cmd run lint`) correctos. Aviso no bloqueante de Vite sobre `__dirname` futuro.
- Se inició el servidor con acceso local en `http://127.0.0.1:3000/` y se dejó la pestaña integrada abierta. Página y logo local: HTTP 200.
- Revisión visual en escritorio y móvil 390 × 844, sin desbordamiento horizontal móvil; probados filtro del catálogo, calculadora (apertura, selección general y cierre), cambio de color y menú móvil. Sin errores/advertencias en la consola capturada. No se enviaron mensajes por WhatsApp.
- Pendientes previos al traslado: imagen externa de Masillas Poliéster en Unsplash con HTTP 404 y solapamientos en la cabecera. No se sustituyeron activos ni se rediseñó la página.
- Sin publicación, commit ni push. Consultar [[estado-del-proyecto]], [[documentos-y-activos]] y [[pendientes]].

## [2026-11-10] implementación | Rediseño según PLAN TRABAJO.md
- Versión recuperable: commit `4685827` y etiqueta local `antes-del-rediseno` (reorganización del propietario, wiki y plan; sin `Docs/`, dependencias ni compilados).
- Skills de Emil Kowalski (MIT) e Impeccable (Apache 2.0) instaladas en `.agents/skills/` desde sus repositorios oficiales, con commits registrados; sin ejecutar lanzadores ni activar hooks. Se aplicaron sus criterios y la skill `seo-organico-ia`.
- Landing reescrita: portada, simulador, categorías, asesoría, cómo comprar, preguntas, ubicación y pie. Retirados testimonios, métricas, controles del prototipo, notas técnicas, calculadora, mapa ilustrativo, «Waze» y menciones a Sherwin-Williams y a servicios. Dirección tomada de la ficha de Maps.
- Modelos 3D: se evaluaron opciones gratuitas; ninguna era realista, sin marca y descargable sin cuenta. El propietario pidió crearlos: sedán, hatchback y pickup modelados por código. Composición visual aprobada por el propietario.
- Prerender con React en la compilación; JSON-LD `Store` con datos confirmados; canónica y sitemap pendientes del dominio.
- Verificado localmente: tipos, 16 pruebas, compilación, 320–1440 px, teclado, movimiento reducido, contraste, simulador y fallos del visor, ausencia de descargas 3D antes del clic, enlaces de Maps/WhatsApp (sin enviar), LCP 0,76–1,20 s y CLS 0,037 con condiciones móviles simuladas. No publicado; sin push.
- Consultar [[estado-del-proyecto]], [[estructura-de-la-landing]], [[decisiones]], [[pendientes]] y [[documentos-y-activos]].

## [2026-11-10] validación | Vehículos 3D aprobados
- El propietario aprobó el aspecto de los vehículos 3D propios del simulador. Se actualizaron [[decisiones]], [[pendientes]], [[estado-del-proyecto]] y [[documentos-y-activos]]. Sin cambios de código ni publicación.

## [2026-11-10] ajuste | Revisión del propietario: ruedas, carrocerías, color, productos y mapa
- Ruedas independientes; frente del hatchback más corto; pickup con frente más corto y doble cabina; selector de color libre corregido (ya no se cierra al arrastrar).
- Sección de productos convertida en vitrina con los ocho productos confirmados y consulta individual; sin marcas ni precios no confirmados.
- Mapa de Google Maps incrustado con carga diferida, por decisión del propietario.
- Verificado localmente (ver [[estado-del-proyecto]]); sin publicación ni push. Decisiones en [[decisiones]].

## [2026-11-11] ajuste y despliegue | Simulador, paleta, testimonios y Vercel
- Simulador reorganizado; paleta en dos columnas de tres familias; carrusel de cinco testimonios de referencia (por instrucción expresa, sin rótulo; pendiente de sustitución, ver [[decisiones]] y [[pendientes]]).
- Verificado localmente (ver [[estado-del-proyecto]]). Commit `78263c7`.
- Despliegue anónimo en Vercel creado con salida precompilada; responde 403 y caduca en una hora. Pendiente: sesión del propietario en Vercel para un enlace provisional usable. Sin dominio ni costos.

## [2026-11-11] despliegue | Enlace provisional en Vercel
- Con la sesión de Vercel del propietario se creó el proyecto `color-center-landing` y se desplegó la compilación verificada: https://color-center-landing.vercel.app. Comprobado en navegador sin sesión (ver [[estado-del-proyecto]]). No indexable mientras haya testimonios de referencia; sin dominio, costos ni push a GitHub.

## [2026-11-11] repositorio | Push a GitHub
- Por indicación del propietario se subieron a `origin/main` (github.com/colorcenter1/COLORCENTERWEB) los commits del rediseño, de `4685827` a `9c01d72`. Antes se verificó que no hubiera secretos, dependencias ni compilados versionados; `Docs/` y la etiqueta local `antes-del-rediseno` no se subieron.
- Siguiente paso: esperar la validación del cliente sobre https://color-center-landing.vercel.app y continuar con sus comentarios.

## [2026-11-19] sincronización y activos | Actualización local desde GitHub
- `main` se adelantó en fast-forward hasta `5bb926b`, ocho commits remotos; la copia local previa quedó respaldada en `stash@{0}` y se reaplicaron/conciliaron los cambios de trabajo sin eliminar los archivos originales de Docs. No se hizo push.
- Se inventariaron visualmente los 14 gráficos actuales de `Docs/`. El cartel se usó como referencia de paleta; `Docs/disolvente/s.w.jpg` se copió a `landing/public/products/productos-de-pintura.jpg` y se muestra en la categoría destacada. Mockups de camisetas/tazas no se publicaron.
- Se actualizó el catálogo de fuentes, la estructura y el estado del paso 3; paso 0 queda completado porque están las cinco skills instaladas. La vigencia/autorización de la foto y un logo limpio/fotos propias siguen pendientes.
- No se incorporó `Docs/` a Git. Build, lint y vista previa tras el cambio pendientes; no se publicó ni se subió trabajo nuevo al remoto.
- Los cambios de página e inventario se guardaron localmente en el commit `7d1c4b9` («Actualiza landing con activos de Docs»). La rama quedó un commit delante de GitHub; no se hizo push.
- Estado técnico y respaldo registrados en `6bd8265`; la wiki confirma el estado final de rama con dos commits locales y conserva el stash anterior.

## [2026-11-19] contacto | WhatsApp oficial confirmado
- El propietario confirmó `+57 300 442 6477` como número oficial. `landing/src/data/business.ts` y el helper ya usan ese número; las consultas preparan mensajes generales, por producto y por color.
- Se actualizó empresa, decisiones, pendientes, plan de mejoras y AGENTS. Paso 5 queda parcialmente verificado por inspección estática; sigue pendiente la prueba interactiva móvil porque no se pudo abrir la vista local. No se envió mensaje.

## [2026-11-19] catálogo y simulador | Catálogos oficiales y modelo 3D genérico
- El propietario eligió la opción 1: modelo 3D genérico sin marca. Se integró el auto conceptual glTF de Khronos, con licencia CC BY 4.0 y crédito visible; la paleta ahora muestra primero seis tonos de frecuencia CESVI Colombia 2023 para reparaciones, con su alcance explicado.
- Se añadieron catálogos interactivos de Sherwin-Williams (fuente regional Brasil) y baslac (EMEA), con categorías de pintura, barniz, masilla, primer, lijas/abrasivos y disolventes; cada sección lleva a su fuente oficial y permite consulta por WhatsApp. No se afirma disponibilidad local. Autolac sigue pendiente de aclarar entre Pinturas Everest (línea AUTOLAC) e Industrias Autolack S.A.S. de Colombia.
- La fotografía ilustrativa de proceso de Gustavo Fring se incorporó desde Pexels con crédito; se revisó visualmente. Se descartó otra foto gratuita al detectar marcas ajenas en envase/auto. No se muestran envases de marca sin permiso.
- `git diff --check` no informó problemas. `npm.cmd run lint` y `npm.cmd run build` no arrancaron porque faltan `tsc` y `vite` en `landing/node_modules`; no se reinstalaron dependencias. Por ello quedan pendientes build, revisión visual/funcional en escritorio/móvil y publicación.
- El cambio de catálogo, simulador, activos y wiki quedó guardado en el commit local `043a393`. No se hizo push.
- Estado Git después de guardar la memoria: `main` está seis commits por delante de `origin/main`; no se subió al remoto.

## [2026-11-19] catálogo de marcas | Se confirma Industrias Autolack S.A.S.
- El propietario respondió “2”: el tercer catálogo debe ser Industrias Autolack S.A.S. de Colombia. Se retiró el rótulo pendiente y se añadió al selector con las líneas oficiales que el sitio publica: Core Colors/poliéster, Azul Especial, Poliéster Premium, Barniz HS y auxiliares (masillas/solventes). Primers y lijas quedan como no confirmados en el índice público consultado.
- Se actualizó la wiki y el inventario con la fuente oficial colombiana; el inventario regional de Sherwin-Williams y baslac continúa sujeto a confirmación de disponibilidad local.

## [2026-11-19] interfaz de catálogo | Se revisan patrones y categorías adicionales
- El propietario pidió aprovechar atributos útiles de las páginas oficiales para mejorar la interfaz y confirmar con él los productos adicionales antes de listarlos. Se documentaron patrones: taxonomía por familias en Sherwin-Williams, fichas con código/uso/enlaces técnicos en baslac y catálogo por líneas en Autolack.
- Se envió una pregunta con las familias adicionales que aparecen en esas fuentes (aditivos/endurecedores, auxiliares/limpiadores, pulido, aerosoles/herramientas y madera/industrial/epóxica). Queda pendiente su confirmación antes de cambiar el catálogo.

## [2026-11-19] catálogo de marcas | Se amplían familias 1–4
- El propietario confirmó que vende catalizadores/endurecedores/aditivos, auxiliares/limpiadores, pulido/accesorios y aerosoles/pistolas/herramientas, y pidió aplicar lo mismo a las otras dos marcas.
- Se añadieron esos grupos a Sherwin-Williams, baslac e Industrias Autolack solo cuando el fabricante muestra esa línea; para los faltantes queda el texto de fuente no encontrada. La opción madera/industrial/epóxica sigue pendiente.
- Se agregó filtro de categorías dentro del catálogo por marca para facilitar encontrar productos.

## [2026-11-19] catálogo comparativo | Selección por categoría entre marcas
- El propietario eligió comparar la misma categoría entre Sherwin-Williams, baslac y Autolack, y pidió incluir descripciones breves de la función de las opciones.
- La interfaz se cambió a diez filtros por categoría; cada filtro muestra tres tarjetas con región de fuente, resumen de función, productos listados, fuente oficial y consulta por WhatsApp. Las tarjetas dejan claro cuando la fuente no publica una línea.
- Los resúmenes no son fichas de aplicación ni confirman compatibilidad; se mantienen referencias oficiales para ampliar detalles. Falta build/revisión visual por ausencia de `vite` y `tsc` local.

## [2026-11-19] GitHub | Sincronización autorizada
- El propietario pidió guardar los cambios en GitHub y autorizó actualizar lo necesario. Se verificó el remoto y se confirmó que `main` estaba seis commits adelante, sin commits remotos nuevos.
- Se subieron los seis commits a `origin/main`; sincronización posterior confirmó `main` y `origin/main` en `7b318cb` (0 adelante/0 atrás). `Docs/` está ignorada y seis archivos sueltos del plan permanecen sin seguimiento, por lo que no se incluyeron.

## [2026-11-19] diferenciación | Ideas interactivas ligeras
- Se revisaron páginas públicas de distribuidores colombianos: ATR organiza categorías por especialidad y permite cotizar por WhatsApp; Metallanos filtra productos por línea y dirige consultas a WhatsApp; Mostry ofrece un orientador de cinco preguntas y cálculos de producto.
- Propuesta inicial para Color Center: lista ligera de varios productos y una sola consulta de cotización por WhatsApp, sin pago ni cuenta. Alternativas: filtro de productos según tipo de trabajo o una guía para ubicar el código de color. Ninguna se registra como decisión del propietario.

## [2026-11-19] diferenciación | Se implementan las tres ideas elegidas
- El propietario eligió «1-2-3»: cotización de varios productos en un solo WhatsApp, guía breve para filtrar el catálogo y consulta de color con código opcional.
- Se añadieron las funciones al código existente de React/TypeScript. La lista y el código solo viven en el navegador y pasan a WhatsApp únicamente si el visitante decide abrir el enlace; no se añadieron pagos, cuentas ni backend.
- Wiki actualizada: [[catalogo-por-marcas]], [[decisiones]], [[inventario-de-datos-web]] y [[estado-del-proyecto]].
- Falta build/lint, revisión visual de escritorio/móvil y comprobación funcional debido a la disponibilidad local de `vite`/`tsc`.

## [2026-11-19] vista previa | Se inicia servidor de desarrollo
- Se instalaron las dependencias del `package-lock.json` con `npm.cmd ci --no-audit --no-fund` (82 paquetes); se ejecutó `npm.cmd run dev` y Vite quedó listo en `http://127.0.0.1:3000/`.
- El navegador integrado no alcanzó el servidor local (timeout); el control de Chrome del escritorio se detuvo porque no pudo determinar su URL con suficiente certeza. La revisión visual queda pendiente; abrir la dirección en un navegador del mismo computador.

## [2026-11-19] vista previa | Se corrige acceso local
- El proceso inicial escuchaba en el puerto, pero no aceptaba conexiones desde el navegador por el aislamiento de red. Se reinició Vite con acceso elevado, enlazado únicamente a `127.0.0.1`.
- `curl.exe` confirmó respuesta local y el navegador integrado cargó Color Center. Se mostró la captura a ~504 px de ancho; faltan escritorio y recorrido funcional completo.

# [2026-11-20] promoción Colorcenter | Combo automotriz
- Se creó una pieza vectorial original para publicar el combo con marca principal Colorcenter y Sherwin-Williams en los envases. Se retiró PaintColor.
- Contenido según la referencia del propietario: barniz ¼ 8937 o C21, poliéster blanco ¼, disolvente 450 ¼, una toalla de microfibra, un Tack Rag y precio $160.000.
- Activo: `landing/public/promos/combo-colorcenter.svg` (1080 × 1350). No publicado. El navegador local bloqueó la vista previa del archivo; se registró como pendiente en inventario/estado.

## [2026-11-20] promoción Colorcenter | Corrección sobre arte original
- El propietario aclaró que se debía conservar la misma imagen y los mismos productos, y cambiar únicamente el nombre PaintColor por Colorcenter, manteniendo Sherwin-Williams.
- Se editó el PNG adjunto original y se reemplazó el arte vectorial previo por `landing/public/promos/combo-colorcenter.png` (1080 × 1182). Vista previa verificada; los productos, envases, demás textos y precio permanecen como en la referencia.

## [2026-11-20] Carrusel de promoción Colorcenter
- Solicitud: preparar tres imágenes HD para publicar con la identidad Colorcenter, productos del combo de $160.000 y consulta de fuentes oficiales Sherwin-Williams.
- Resultado: tres PNG individuales de 1080 × 1350 revisados visualmente. Wordmark y paleta de `Docs/logo/CARTEL-COLORCENTER.jpg`; fotos de producto derivadas del adjunto del propietario. No se publicó externamente.
- Fuentes oficiales: [Barniz 8937](https://www2.sherwin-auto.com.br/produtos/vernizes/vernizes-alta-performance/verniz-alto-solidos-8937/), [Ultra 7000](https://www.sherwin-auto.com.br/produtos/tintas/tintas-base-poliester/ultra-7000-ultrabase/) y [Pano Pega Poeira SW](https://www.sherwin-auto.com.br/produtos/equipamentos-e-acessorios/equipamentos-e-acessorios-preparacao-e-pintura/pano-pega-poeira-sw/).
- Pendiente: confirmar si el disolvente de la oferta es 450 (la página oficial encontrada identifica Thinner 454) y validar precio/existencias antes de publicar.

## [2026-11-26] catálogo | Revisión de la página oficial de Autolack
- La página oficial lista catálogos para poliuretano, poliéster, monocomponente, madera, epóxico y auxiliares; también enlaza colores, lanzamientos y certificados de análisis.
- El propietario descargará archivos disponibles y los subirá a `Docs/`. Pendiente de catalogarlos al recibirlos, conservando originales y distinguiendo información del fabricante de disponibilidad en Colorcenter.
- Fuente: [Industrias Autolack SAS — Productos](https://autolack.com.co/productos/productos.html). Los detalles internos de los catálogos dinámicos no se pudieron extraer en esta revisión.

## [2026-11-26] catálogo | Revisión de documentos Autolack
- Se revisaron visualmente las ocho capturas de tarjetas del catálogo PUR y una ficha PDF de Entonadores PS. Las 41 fichas PDF presentes en `Docs/autolack/poliester/` tienen el mismo SHA-256 y tamaño (311.931 bytes): son copias idénticas, aunque sus nombres sugieren productos distintos.
- La ficha común (3 páginas; metadatos 2025-04-07) indica mezcla 1:1 v/v con Diluyente PUR ATL, 2–3 manos y tiempos de oreo propios del sistema Entonadores PS; restringe su uso a personal profesional/pintores calificados. Se documentó sin extender sus instrucciones a otros productos.
- Inventario, estado y catálogo actualizados en [[documentos-y-activos]], [[estado-del-proyecto]] y [[catalogo-por-marcas]]. Pendiente recibir descargas diferenciadas por producto.

## [2026-11-26] catálogo | Criterio visual y asesoría Autolack
- El propietario autorizó recortar las tarjetas de las capturas PUR para usar la imagen genérica con el nombre correcto, preservando capturas originales y sin presentar la lata como envase exacto.
- Aclaró que el cliente normalmente recibe asesoría de Colorcenter o de su pintor. El flujo futuro puede guiar la selección/cotización; las recomendaciones de aplicación requieren la ficha válida del sistema y acompañamiento profesional.

## [2026-11-26] catálogo | Regla de publicación de imágenes Autolack
- El propietario precisó que no se suba a la web ninguna imagen de producto que no tenga su ficha técnica correspondiente. Se actualizaron inventario, estado y catálogo; no se copiaron imágenes nuevas a `landing/public/`.
- Revisión recursiva: 114 PDF y 42 PNG en `Docs/`; Autolack contiene 114 PDF y 33 capturas. Los PDF Autolack representan 20 grupos de contenido, con 41 copias idénticas de “Entonadores PS”.
- Se excluyen del catálogo web las imágenes sin ficha coincidente y se registran discrepancias para aclarar con el fabricante. Los originales permanecen en Docs.

## [2026-11-26] simulador y catálogo | Actualización para vista previa
- Se agregaron resúmenes cortos por familia Autolack respaldados por fichas técnicas recibidas. Las referencias a Barniz Express/Plus se identifican con ficha propia pendiente; no se publicaron imágenes nuevas sin correspondencia técnica comprobada.
- Se hizo más visible la luz de freno trasera del modelo conceptual 3D al mejorar su escala y emisión roja. Revisión visual manual en la vista 3D tras girar el auto.
- Vista previa local: `http://127.0.0.1:3001/`. Build, lint y pruebas no ejecutadas.

## [2026-11-26] portada y catálogo | Recortes vinculados a fichas
- Se amplió el espacio asignado al abanico cromático del hero y se revisó a 1366 px; la paleta se ve más grande y conserva el flujo de una columna en móvil.
- Se integraron tres imágenes baslac (20-24, 40-10, 40-40) con fichas oficiales enlazadas, y cuatro recortes de tarjetas Autolack (PUR DTM, epóxico industrial, masilla poliéster y Diluyente PUR ATL) con PDF local correspondiente. Originales en Docs siguen intactos. No se incorporaron imágenes sin ficha coincidente; no hubo fichas Baslac locales.
- Se retiró del área pública una foto previa de tres envases sin fichas técnicas asociadas y se sustituyó por una imagen ilustrativa Pexels con crédito/licencia ya documentados.
- Se actualizaron catálogo, inventario, estado e índice de wiki. Build `npm.cmd run build` completado; advertencia de chunk JavaScript mayor a 500 kB. Revisión visual manual móvil (390 px) y escritorio (1366 px); lint y pruebas no ejecutados. Sin publicación remota.

## [2026-11-30] campaña y actualización | Carrusel Colorcenter
- Se creó un carrusel de tres piezas verticales 1080 × 1350 inspirado en las referencias del propietario y con el logo/paleta Colorcenter: Baslac 40-10, Baslac 40-40 y Autolack PUR DTM. Incluye frases gancho, beneficios respaldados por ficha técnica y espacio sin precio.
- Se entregaron PNG listos para redes, SVG editables con medios/fuente, LEEME con copy y fuentes, y ZIP en `entregables/carrusel-rendimiento/`. Copia local servida desde `landing/public/promos/carrusel-rendimiento/` a petición de cargar las modificaciones de la web.
- La compilación `npm.cmd run build` terminó correctamente; aviso de fragmento JavaScript superior a 500 kB. `git diff --check` sin errores de espacios. Lint y pruebas no ejecutados.
- No se pudo actualizar el despliegue Vercel: la terminal no pudo resolver `registry.npmjs.org` para obtener Vercel CLI y el navegador no dejó verificar el panel de Vercel. El URL existente no se alteró y no hubo publicación remota.

## [2026-11-30] interfaz | Bienvenida y movimiento
- La portada se simplificó a una imagen ilustrativa del pintor con pistola, bienvenida grande y dos opciones principales. Zoom lento continuo con preferencia de movimiento reducido respetada.
- La paleta cromática de 20 tonos se separó debajo de la bienvenida como segundo bloque. Tarjetas del catálogo/productos y opciones de guía reciben una elevación sutil solo con cursor.
- Build y prerender correctos; aviso de fragmento 3D mayor a 500 kB. `git diff --check` correcto. Vista previa local en `http://127.0.0.1:3001/`; navegador integrado agotó el tiempo y la inspección visual queda pendiente. Sin publicación remota.

## [2026-11-30] interfaz | Portada centrada y paleta interactiva
- Se añadió una veladura blanca translúcida sobre la foto de bienvenida, con una capa azul suave para mantener el contraste. El mensaje ahora está centrado y ocupa más espacio.
- Los dos botones de portada comparten estilo y ancho. Las tarjetas del abanico se elevan al pasar el cursor en dispositivos compatibles y el efecto se omite con movimiento reducido.
- Revisión visual en navegador móvil; build y prerender completados. Aviso existente de chunk 3D superior a 500 kB. `git diff --check` limpio. Vista previa `http://localhost:3002/`, sin publicación remota.

## [2026-11-30] publicación | Proyecto Vercel no localizado
- La cuenta autenticada completó la autorización de Vercel CLI. El espacio de equipo `colorcenter` lista cero proyectos; el espacio personal también muestra «Deploy your first project».
- No se publicó ni creó un proyecto alterno para evitar cambiar el destino o dominio por error. La compilación actual de `landing/` está correcta y `Docs/` permanece fuera del directorio de despliegue.
- Para completar falta iniciar sesión en el workspace donde existe `color-center-landing` o dar acceso a la cuenta autenticada; después publicar en producción y validar la URL pública.

## [2026-11-30] interfaz | Tipografía y botones de bienvenida
- «COLORCENTER» quedó unido, en mayúsculas, blanco y más grande que «¡Bienvenido!», que ahora va en amarillo.
- Los botones de consulta y simulador tienen acabado de vidrio y una animación breve de salto al pasar el cursor; se respeta la preferencia de movimiento reducido.
- Build y prerender completados; persiste aviso de chunk 3D mayor a 500 kB. Revisión visual del cambio pendiente; no se publicó.

## [2026-11-30] contacto | Número de WhatsApp reemplazado
- Por indicación del propietario, el nuevo contacto oficial es `+57 318 387 4667`, en reemplazo de `+57 300 442 6477`.
- Se cambió el dato central usado por botones y mensajes, el contacto mostrado sin JavaScript, las expectativas de URL y la memoria canónica. Build pendiente; pruebas no ejecutadas; sin publicación remota.

## [2026-11-30] publicación | Revisión pública en Vercel
- Se desplegó la carpeta `landing/` en el nuevo proyecto Vercel `color-center-web-preview`, con alias público `https://color-center-web-preview.vercel.app/`. Estado `READY`; comprobación pública HTTP 200 y revisión visual en navegador.
- Se verificó el número `+57 318 387 4667` en la portada, productos, catálogo, simulador y pie; el HTML no contiene el número anterior. Imagen promocional y recurso del catálogo responden 200.
- Es un proyecto separado: el sitio original `color-center-landing.vercel.app` no se modificó. La conexión automática a GitHub falló por falta de Login Connection; publicación manual. `Docs/` no se incluyó. Build y prerender correctos, sin pruebas; aviso de chunk 3D >500 kB.
