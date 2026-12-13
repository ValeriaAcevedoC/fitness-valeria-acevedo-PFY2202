# ActivaFit – Seguimiento de entrenamientos

## Información del proyecto

- **Estudiante:** Valeria Acevedo
- **Institución:** Duoc UC
- **Asignatura:** Desarrollo Frontend II (PFY2202)
- **Semana:** 8
- **Evaluación:** Sumativa
- **Actividad:** Desarrollando componentes frontend con calidad en el código

## Aplicación publicada

- [ActivaFit – GitHub Pages](https://valeriaacevedoc.github.io/fitness-valeria-acevedo-PFY2202/)
- [Repositorio GitHub](https://github.com/ValeriaAcevedoC/fitness-valeria-acevedo-PFY2202)

## Descripción del proyecto

ActivaFit es una aplicación web desarrollada con React, JavaScript, HTML y CSS, orientada al registro y seguimiento de planes de entrenamiento personal.

La aplicación permite explorar rutinas de ejercicio mediante una API REST simulada, consultar información detallada mediante una API GraphQL simulada y registrar entrenamientos en un plan personal, realizando un seguimiento de su cumplimiento.

El proyecto incorpora pruebas unitarias, pruebas de integración, pruebas end-to-end y herramientas de análisis de código, dando continuidad a los contenidos desarrollados durante las semanas anteriores e incorporando las oportunidades de mejora identificadas en la retroalimentación de la semana 7.

## Funcionalidades principales

- Página de inicio con presentación de la aplicación.
- Listado de seis entrenamientos mediante API REST mock.
- Filtrado por categorías: Cardio, Fuerza y Flexibilidad.
- Consulta de detalles individuales mediante GraphQL mock.
- Visualización de ejercicios, series, repeticiones, duración y calorías estimadas.
- Registro de entrenamientos en un plan personal.
- Prevención de registros duplicados.
- Cambio de estado entre pendiente y completado.
- Eliminación de entrenamientos registrados.
- Indicadores y barra de progreso.
- Persistencia de información mediante localStorage.
- Estados de carga, error y contenido vacío.
- Recuperación de peticiones mediante reintentos.
- Manejo de rutas inexistentes.
- Diseño responsive adaptable a dispositivos móviles.

## Tecnologías utilizadas

| Tecnología | Propósito |
|---|---|
| React | Desarrollo de componentes e interfaces. |
| JavaScript | Implementación de la lógica de negocio. |
| HTML5 | Estructura semántica de la aplicación. |
| CSS3 | Estilos y diseño responsive. |
| Vite | Entorno de desarrollo y compilación. |
| React Router DOM | Navegación entre páginas. |
| Context API | Administración del plan personal. |
| localStorage | Persistencia de entrenamientos. |
| MSW | Simulación de peticiones REST y GraphQL. |
| GraphQL | Consulta de detalles de entrenamientos. |
| Jest | Ejecución de pruebas unitarias e integradas. |
| Babel | Transformación de JavaScript y JSX. |
| React Testing Library | Pruebas de componentes, hooks e interacciones. |
| Cypress | Ejecución de pruebas end-to-end. |
| ESLint | Análisis estático y calidad del código. |
| npm | Administración y auditoría de dependencias. |
| Git y GitHub | Control de versiones. |
| GitHub Actions | Automatización de la compilación y publicación. |
| GitHub Pages | Alojamiento de la aplicación web. |

## Arquitectura y organización del proyecto

La aplicación utiliza una arquitectura modular, separando los componentes de presentación, servicios, hooks, almacenamiento y utilidades.

```text
fitness-valeria-acevedo-PFY2202/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── cypress/
│   └── e2e/
│       └── activafit.cy.js
├── evidencias/
├── public/
│   └── mockServiceWorker.js
├── src/
│   ├── cache/
│   │   └── crearCache.js
│   ├── components/
│   │   ├── EstadoConsulta.jsx
│   │   ├── Navbar.jsx
│   │   └── TarjetaEntrenamiento.jsx
│   ├── context/
│   │   ├── PlanContext.js
│   │   └── PlanProvider.jsx
│   ├── hooks/
│   │   ├── useConsulta.js
│   │   ├── useDetalleEntrenamiento.js
│   │   ├── useEntrenamientos.js
│   │   └── usePlan.js
│   ├── mocks/
│   │   ├── browser.js
│   │   ├── entrenamientos.js
│   │   ├── handlers.js
│   │   └── server.js
│   ├── pages/
│   │   ├── DetalleEntrenamiento.jsx
│   │   ├── Entrenamientos.jsx
│   │   ├── Inicio.jsx
│   │   ├── MiPlan.jsx
│   │   └── NoEncontrada.jsx
│   ├── services/
│   │   ├── detalleEntrenamientoService.js
│   │   └── entrenamientosService.js
│   ├── tests/
│   │   ├── App.test.jsx
│   │   ├── cache.test.js
│   │   ├── EstadoConsulta.test.jsx
│   │   ├── formatos.test.js
│   │   ├── hooks.test.jsx
│   │   ├── plan.test.jsx
│   │   ├── servicios.test.js
│   │   ├── validaciones.test.js
│   │   ├── setupTests.js
│   │   └── styleMock.js
│   ├── utils/
│   │   ├── formatos.js
│   │   ├── planStorage.js
│   │   ├── solicitarJson.js
│   │   └── validaciones.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.e2e
├── .gitignore
├── babel.config.cjs
├── cypress.config.js
├── eslint.config.js
├── jest.config.cjs
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Integración con API REST y GraphQL

### API REST

Se utiliza una API REST simulada mediante MSW para obtener el listado de entrenamientos.

- **Método:** GET
- **Endpoint:** `/api/entrenamientos`

Cada entrenamiento contiene:

- Identificador.
- Título.
- Duración.
- Categoría.

Los datos obtenidos permiten construir dinámicamente el listado y aplicar filtros según la categoría seleccionada.

### API GraphQL

Se utiliza una API GraphQL simulada para consultar la información detallada de cada entrenamiento.

- **Método:** POST
- **Endpoint:** `/api/graphql`
- **Operación:** `DetalleEntrenamiento`

La consulta obtiene los siguientes datos:

- Identificador del entrenamiento.
- Título.
- Categoría.
- Duración.
- Calorías estimadas.
- Ejercicios asociados.
- Cantidad de series.
- Repeticiones o tiempo de ejecución.

Las calorías corresponden a valores simulados con fines académicos.

### Configuración de MSW

MSW se inicializa antes del renderizado de React, permitiendo que las peticiones sean interceptadas desde el inicio de la aplicación.

Se utilizan manejadores compartidos entre el navegador y las pruebas automatizadas, manteniendo la consistencia de las respuestas simuladas.

La latencia es configurable mediante la variable `VITE_MOCK_DELAY_MS`.

| Entorno | Latencia predeterminada |
|---|---:|
| Desarrollo | 300 ms |
| Pruebas unitarias | 0 ms |
| Pruebas E2E | 0 ms |

Adicionalmente, se incorporó un mecanismo de simulación de errores REST y GraphQL disponible exclusivamente en el modo E2E, permitiendo verificar escenarios de fallo sin afectar el funcionamiento habitual de la aplicación.

## Navegación de la aplicación

Se utiliza React Router DOM con HashRouter para administrar las diferentes rutas y mantener la compatibilidad con GitHub Pages.

| Ruta | Funcionalidad |
|---|---|
| `/` | Página de inicio. |
| `/entrenamientos` | Listado y filtrado de entrenamientos. |
| `/entrenamientos/:id` | Detalle individual del entrenamiento. |
| `/mi-plan` | Registro y seguimiento del plan personal. |
| `*` | Página de error 404 para rutas inexistentes. |

El menú de navegación permite identificar visualmente la sección activa y acceder a las principales funcionalidades desde cualquier página.

## Manejo de errores y validación de datos

Los servicios REST y GraphQL utilizan la función compartida `solicitarJson`, que centraliza el manejo de peticiones y errores.

Se implementaron los siguientes mecanismos:

- Timeout configurable de 8 segundos.
- Cancelación de peticiones mediante AbortController.
- Manejo de errores HTTP 404, 500 y otros estados no exitosos.
- Detección de respuestas JSON inválidas.
- Validación de la estructura de los datos recibidos.
- Manejo de errores específicos de GraphQL.
- Traducción de fallos de conexión a mensajes comprensibles en español.
- Preservación de la causa original del error cuando corresponde.
- Limpieza de temporizadores y listeners.
- Recuperación mediante el botón Reintentar.

La centralización de estas responsabilidades permite mantener un comportamiento consistente entre las distintas integraciones y reducir la duplicación de código.

## Hooks reutilizables y caché independiente

La lógica de consulta se encuentra separada de los componentes de presentación mediante los siguientes hooks:

| Hook | Responsabilidad |
|---|---|
| `useConsulta` | Administra estados de carga, resultados, errores, cancelaciones, caché y reintentos. |
| `useEntrenamientos` | Obtiene el listado de entrenamientos mediante REST. |
| `useDetalleEntrenamiento` | Consulta los detalles individuales mediante GraphQL. |
| `usePlan` | Proporciona acceso al contexto del plan personal. |

La caché se implementa mediante el módulo independiente `crearCache`, que permite almacenar información por clave, configurar su expiración e invalidar registros.

Su duración predeterminada es de cinco minutos.

Las pruebas utilizan instancias independientes, evitando modificar el estado de la caché de producción.

También se verifica la cancelación de peticiones al cambiar de entrenamiento o desmontar un componente, evitando que respuestas obsoletas sobrescriban los datos actuales.

## Componentes y utilidades reutilizables

Para reducir la duplicación de código se implementaron componentes y funciones compartidas.

- `TarjetaEntrenamiento`: reutilizado en el listado de entrenamientos y en el plan personal.
- `EstadoConsulta`: utilizado para representar estados de carga, errores y reintentos.
- `Navbar`: componente de navegación principal.
- `formatearDuracion`: presentación consistente de la duración en minutos.
- `formatearCalorias`: presentación de calorías en kcal.
- `formatearRepeticiones`: presentación de repeticiones o tiempos de ejercicio.

Esta separación facilita el mantenimiento, la reutilización y las pruebas independientes de cada responsabilidad.

## Administración del plan personal

Se utiliza Context API para compartir el estado del plan personal entre las diferentes páginas de la aplicación.

El usuario puede:

- Agregar entrenamientos.
- Evitar registros duplicados.
- Marcar entrenamientos como completados.
- Cambiar nuevamente su estado a pendiente.
- Eliminar entrenamientos.
- Consultar el total de entrenamientos registrados.
- Visualizar la cantidad de entrenamientos completados y pendientes.
- Consultar el porcentaje de cumplimiento de su plan.

La información se almacena mediante localStorage, permitiendo recuperar los entrenamientos registrados después de recargar la página.

Las operaciones de almacenamiento están desacopladas de los componentes y admiten la inyección de almacenamientos simulados para facilitar las pruebas.

En caso de que el almacenamiento local no se encuentre disponible, la aplicación mantiene el plan en memoria durante la sesión, aunque los datos no podrán recuperarse después de recargar la página.

## Diseño responsive y accesibilidad

La interfaz utiliza una paleta de colores azules, tarjetas reutilizables y una distribución adaptable a diferentes tamaños de pantalla.

Se incorporaron las siguientes características:

- Diseño adaptable a computadores y dispositivos móviles.
- Distribución mediante CSS Grid y Flexbox.
- Etiquetas asociadas a los controles de formulario.
- Elementos HTML semánticos.
- Indicadores visuales de navegación activa.
- Mensajes de error mediante `role="alert"`.
- Estados informativos mediante `role="status"`.
- Nombres accesibles para botones y enlaces.
- Barra de progreso mediante el elemento HTML `progress`.
- Consideración de la preferencia de movimiento reducido.

## Mejoras incorporadas según la retroalimentación de la semana 7

Durante el desarrollo de esta evaluación sumativa se consideraron las seis oportunidades de mejora identificadas por el docente en la actividad anterior.

| Recomendación del docente | Mejora implementada |
|---|---|
| Homologar los servicios REST y GraphQL. | Se creó una utilidad compartida de peticiones HTTP, incorporando timeout, validaciones, cancelaciones y manejo consistente de errores. |
| Extraer la lógica de consulta a hooks reutilizables. | Se implementaron useConsulta, useEntrenamientos y useDetalleEntrenamiento, acompañados de pruebas aisladas. |
| Evitar duplicación entre componentes y reglas de formato. | Se reutilizan TarjetaEntrenamiento, EstadoConsulta y funciones compartidas para duración, calorías y repeticiones. |
| Desacoplar la caché de producción. | Se creó un módulo independiente con expiración configurable e inyección de instancias aisladas durante las pruebas. |
| Ampliar las pruebas E2E. | Se incorporaron ocho escenarios, incluyendo inicio, errores REST, errores GraphQL, persistencia y rutas inexistentes. |
| Eliminar andamiaje innecesario de Cypress y configurar la latencia. | Se configuró Cypress manualmente, sin fixtures de ejemplo ni archivos de soporte innecesarios, y se estableció una latencia configurable según el entorno. |

Estas mejoras permiten reducir la duplicación de código, mejorar la mantenibilidad, facilitar las pruebas y aumentar la confiabilidad de la aplicación.

## Pruebas unitarias e integradas

Se configuró Jest utilizando Babel, jest-fixed-jsdom, React Testing Library y MSW.

Las pruebas verifican tanto funciones aisladas como la integración entre componentes, servicios, hooks, navegación y almacenamiento.

Se utilizaron las siguientes herramientas y técnicas:

- Consultas por rol.
- userEvent para simular interacciones.
- within para delimitar consultas.
- renderHook para pruebas aisladas de hooks.
- MemoryRouter para verificar la navegación.
- Manejadores personalizados de MSW.
- Pruebas parametrizadas mediante test.each.
- Instancias independientes de caché.
- Almacenamientos simulados.
- Verificación de respuestas exitosas y escenarios de error.

### Resultados de las pruebas

| Suite | Pruebas aprobadas |
|---|---:|
| formatos.test.js | 4 |
| validaciones.test.js | 22 |
| cache.test.js | 7 |
| servicios.test.js | 24 |
| EstadoConsulta.test.jsx | 4 |
| hooks.test.jsx | 10 |
| plan.test.jsx | 16 |
| App.test.jsx | 12 |
| **Total** | **99** |

**Resultado final:**

- Suites aprobadas: 8 de 8.
- Pruebas aprobadas: 99 de 99.
- Pruebas fallidas: 0.

Las pruebas fueron ejecutadas nuevamente después de corregir las vulnerabilidades de las dependencias, manteniendo los mismos resultados.

## Cobertura de código

Las instrucciones establecen una cobertura mínima del 70 % en sentencias, funciones y líneas. La pauta de evaluación establece un 90 % de cobertura para alcanzar el máximo nivel de logro en este criterio.

Los resultados obtenidos superan ambos objetivos.

| Indicador | Cobertura obtenida |
|---|---:|
| Statements | 99,83 % |
| Branches | 98,94 % |
| Functions | 100 % |
| Lines | 99,83 % |

### Umbrales mínimos de cobertura

Adicionalmente, se configuraron umbrales mínimos en Jest para evitar regresiones de cobertura:

| Indicador | Umbral configurado |
|---|---:|
| Statements | 95 % |
| Branches | 90 % |
| Functions | 95 % |
| Lines | 95 % |

Si una modificación futura disminuye la cobertura por debajo de estos valores, la ejecución de Jest con cobertura finalizará con un error.

La medición considera los componentes, páginas, servicios, hooks, contexto, caché y utilidades. Se excluyen los archivos de pruebas, mocks y el punto de entrada `main.jsx`, cuyo funcionamiento se verifica mediante las pruebas E2E.

El informe HTML se genera en:

`coverage/lcov-report/index.html`

Las líneas 76 y 77 de `solicitarJson.js` permanecen sin cobertura. No obstante, los resultados superan ampliamente los umbrales establecidos.

## Pruebas end-to-end con Cypress

Cypress fue configurado para ejecutar pruebas en Chrome, utilizando un viewport de 1280 × 800, grabación de video, capturas automáticas ante fallos y aislamiento entre pruebas.

Se implementaron ocho pruebas E2E, superando las cuatro solicitadas en las instrucciones.

### Escenarios evaluados

| N.º | Escenario | Resultado |
|---|---|---|
| 1 | Visualización del inicio y navegación a entrenamientos. | Aprobado |
| 2 | Listado REST y filtrado por categoría. | Aprobado |
| 3 | Consulta de detalles y ejercicios mediante GraphQL. | Aprobado |
| 4 | Registro de entrenamientos y prevención de duplicados. | Aprobado |
| 5 | Seguimiento del progreso, persistencia y eliminación. | Aprobado |
| 6 | Manejo y recuperación de errores REST. | Aprobado |
| 7 | Manejo y recuperación de errores GraphQL. | Aprobado |
| 8 | Manejo de rutas inexistentes y regreso al inicio. | Aprobado |

**Resultado final:**

- Pruebas ejecutadas: 8.
- Pruebas aprobadas: 8.
- Pruebas fallidas: 0.
- Pruebas omitidas: 0.
- Grabación de video: habilitada.

Las pruebas utilizan comprobaciones automáticas de Cypress, sin incorporar esperas fijas innecesarias.

El video de ejecución se genera en:

`cypress/videos/activafit.cy.js.mp4`

Después de actualizar las dependencias para corregir las vulnerabilidades detectadas, se ejecutaron nuevamente las ocho pruebas E2E, manteniendo todos los escenarios aprobados.

## Calidad del código con ESLint

Se utilizó ESLint para verificar la consistencia y calidad del código fuente.

Se excluyeron del análisis los archivos generados automáticamente, como los informes de cobertura, archivos de compilación, grabaciones de Cypress y el Service Worker generado por MSW.

El código fuente y las pruebas desarrolladas permanecen incluidos en el análisis.

Comando de verificación:

```bash
npm run lint -- --max-warnings 0
```

**Resultados:**

- Errores: 0.
- Advertencias: 0.

El análisis fue ejecutado nuevamente después de actualizar las dependencias, manteniendo los mismos resultados.

## Compilación de producción

La aplicación fue compilada correctamente mediante Vite, generando los archivos de producción en la carpeta `dist`.

```bash
npm run build
```

Durante la compilación se presentó una advertencia de optimización relacionada con el tamaño del archivo JavaScript generado, superior a 500 kB después de la minificación.

Esta advertencia no impidió completar la compilación ni el despliegue inicial de la aplicación.

Como oportunidad de mejora futura, se considera implementar división de código mediante importaciones dinámicas para optimizar el tamaño de los archivos y su carga inicial.

## Auditoría de seguridad y corrección de vulnerabilidades

Durante la revisión inicial de dependencias se detectaron 18 vulnerabilidades moderadas asociadas a dependencias indirectas de las herramientas de desarrollo, principalmente relacionadas con `minimatch` y `glob`.

Para corregirlas, se utilizó la configuración `overrides` de npm, actualizando las siguientes dependencias:

| Dependencia | Versión actualizada |
|---|---|
| minimatch | 11.0.13 |
| glob | 14.0.9 |

La configuración incorporada en `package.json` es la siguiente:

```json
"overrides": {
  "minimatch": "11.0.13",
  "glob": "14.0.9"
}
```

Estas actualizaciones permitieron corregir las vulnerabilidades reportadas sin modificar las versiones de Jest ni Babel y sin utilizar `npm audit fix --force`.

Debido a que las actualizaciones corresponden a cambios de versiones mayores de dependencias indirectas, se realizaron nuevamente todas las verificaciones de calidad para comprobar su compatibilidad.

### Resultados de seguridad antes y después

| Indicador | Antes | Después |
|---|---:|---:|
| Vulnerabilidades en producción | 0 | 0 |
| Vulnerabilidades moderadas en desarrollo | 18 | 0 |
| Vulnerabilidades altas | 0 | 0 |
| Vulnerabilidades críticas | 0 | 0 |
| **Total de vulnerabilidades detectadas** | **18** | **0** |

### Comandos de auditoría

Auditoría de dependencias de producción:

```bash
npm audit --omit=dev
```

Auditoría completa, incluyendo dependencias de desarrollo:

```bash
npm audit
```

Ambos comandos entregaron el siguiente resultado:

```text
found 0 vulnerabilities
```

### Verificación posterior a las actualizaciones

| Verificación | Resultado |
|---|---|
| Pruebas unitarias e integradas | 99/99 aprobadas |
| Suites de Jest | 8/8 aprobadas |
| Pruebas E2E | 8/8 aprobadas |
| Cobertura de sentencias | 99,83 % |
| Cobertura de ramas | 98,94 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 99,83 % |
| Errores de ESLint | 0 |
| Advertencias de ESLint | 0 |
| Compilación de producción | Exitosa |
| Vulnerabilidades detectadas | 0 |

Las verificaciones realizadas confirman que las actualizaciones no afectaron los escenarios de funcionamiento evaluados ni la cobertura de las pruebas de la aplicación.

El archivo `package-lock.json` conserva las versiones instaladas para facilitar la reproducibilidad del proyecto.

Los resultados de seguridad corresponden al estado de las dependencias al momento de realizar la auditoría. Se recomienda continuar revisándolas periódicamente.

## Publicación mediante GitHub Pages

El proyecto se encuentra publicado mediante GitHub Pages utilizando un workflow de GitHub Actions.

El archivo de configuración se encuentra en:

`.github/workflows/deploy.yml`

El proceso automatizado realiza las siguientes acciones:

1. Obtiene el código fuente desde el repositorio.
2. Configura Node.js 24.
3. Instala las dependencias mediante `npm ci`.
4. Compila la aplicación utilizando Vite.
5. Genera los archivos de producción.
6. Publica el contenido de la carpeta `dist` en GitHub Pages.

El workflow se ejecuta automáticamente cuando se realizan actualizaciones en la rama `main` y también permite su ejecución manual.

Se configuró la ruta base de Vite de acuerdo con el nombre del repositorio y se utilizó HashRouter para mantener la navegación compatible con el alojamiento estático.

**Aplicación publicada:**

https://valeriaacevedoc.github.io/fitness-valeria-acevedo-PFY2202/

## Instalación y ejecución del proyecto

### Requisitos

- Node.js 24.
- npm.
- Git.
- Google Chrome para ejecutar las pruebas E2E con la configuración utilizada.

### Clonar el repositorio

```bash
git clone https://github.com/ValeriaAcevedoC/fitness-valeria-acevedo-PFY2202.git
cd fitness-valeria-acevedo-PFY2202
```

### Instalar dependencias

```bash
npm ci
```

Este comando instala las dependencias respetando las versiones registradas en `package-lock.json`.

### Ejecutar la aplicación

```bash
npm run dev
```

Abrir en el navegador:

`http://localhost:5173/`

### Ejecutar pruebas unitarias e integradas

```bash
npm test -- --runInBand
```

### Ejecutar pruebas en modo observación

```bash
npm run test:watch
```

### Generar informe de cobertura

```bash
npm run test:coverage -- --runInBand
```

El informe HTML puede consultarse en:

`coverage/lcov-report/index.html`

### Verificar la calidad del código

```bash
npm run lint -- --max-warnings 0
```

### Ejecutar pruebas E2E

En una primera terminal, iniciar la aplicación en modo E2E:

```bash
npm run dev:e2e
```

En una segunda terminal, ejecutar Cypress:

```bash
npm run e2e -- --browser chrome
```

Para utilizar la interfaz gráfica de Cypress:

```bash
npm run e2e:open
```

La aplicación debe encontrarse ejecutándose en el puerto 5173 durante las pruebas E2E.

### Generar compilación de producción

```bash
npm run build
```

### Previsualizar la compilación

```bash
npm run preview
```

### Auditar dependencias

```bash
npm audit --omit=dev
npm audit
```

## Evidencias

Las evidencias del desarrollo, funcionamiento, seguridad y calidad del proyecto se encuentran en la carpeta `evidencias`.

| N.º | Evidencia | Archivo |
|---|---|---|
| 01 | Resultados de Jest y cobertura. | [Ver evidencia](evidencias/01_cobertura_jest.png) |
| 02 | Validación de ESLint sin errores ni advertencias. | [Ver evidencia](evidencias/02_validacion_eslint.png) |
| 03 | Compilación de producción. | [Ver evidencia](evidencias/03_compilacion_produccion.png) |
| 04 | Auditoría de producción con cero vulnerabilidades. | [Ver evidencia](evidencias/04_auditoria_produccion.png) |
| 05 | Auditoría completa con cero vulnerabilidades. | [Ver evidencia](evidencias/05_auditoria_desarrollo.png) |
| 06 | Ocho pruebas E2E aprobadas. | [Ver evidencia](evidencias/06_pruebas_e2e.png) |
| 07 | Página de inicio. | [Ver evidencia](evidencias/07_pagina_inicio.png) |
| 08 | Listado de entrenamientos mediante REST. | [Ver evidencia](evidencias/08_listado_entrenamientos_rest.png) |
| 09 | Filtrado por categoría. | [Ver evidencia](evidencias/09_filtro_categoria.png) |
| 10 | Detalle de entrenamiento mediante GraphQL. | [Ver evidencia](evidencias/10_detalle_entrenamiento_graphql.png) |
| 11 | Registro y prevención de duplicados. | [Ver evidencia](evidencias/11_registro_entrenamiento.png) |
| 12 | Seguimiento del plan personal. | [Ver evidencia](evidencias/12_seguimiento_plan_personal.png) |
| 13 | Página no encontrada. | [Ver evidencia](evidencias/13_pagina_no_encontrada.png) |
| 14 | Manejo de errores REST. | [Ver evidencia](evidencias/14_error_api_rest.png) |
| 15 | Recuperación de errores REST. | [Ver evidencia](evidencias/15_recuperacion_api_rest.png) |
| 16 | Manejo de errores GraphQL. | [Ver evidencia](evidencias/16_error_api_graphql.png) |
| 17 | Recuperación de errores GraphQL. | [Ver evidencia](evidencias/17_recuperacion_api_graphql.png) |
| 18 | Diseño responsive. | [Ver evidencia](evidencias/18_diseno_responsive.png) |
| 19 | Informe HTML de cobertura. | [Ver evidencia](evidencias/19_informe_cobertura_html.png) |

Las evidencias 04 y 05 fueron actualizadas después de corregir las vulnerabilidades de las dependencias.

Las demás evidencias se conservaron debido a que los resultados funcionales y de calidad se mantuvieron después de las actualizaciones.

## Cumplimiento de los requisitos de la evaluación

| Requisito | Resultado |
|---|---|
| Construcción del frontend mediante HTML, CSS, JavaScript y React. | Cumplido |
| Integración con API REST mock. | Cumplido |
| Integración con API GraphQL mock. | Cumplido |
| Registro y seguimiento de planes de ejercicio. | Cumplido |
| Implementación de Jest. | Cumplido |
| Implementación de React Testing Library. | Cumplido |
| Simulación de integraciones mediante MSW. | Cumplido |
| Cobertura mínima del 70 % en los indicadores solicitados. | Superado |
| Cobertura del 90 % correspondiente al máximo nivel de logro. | Superado |
| Configuración de Cypress. | Cumplido |
| Creación de al menos cuatro pruebas E2E. | Superado: 8 pruebas |
| Implementación de herramientas de linting. | Cumplido |
| Publicación del código en GitHub. | Cumplido |
| Nombre del repositorio según el formato solicitado. | Cumplido |

## Resumen final de calidad

| Indicador | Resultado definitivo |
|---|---:|
| Suites de Jest aprobadas | 8/8 |
| Pruebas unitarias e integradas aprobadas | 99/99 |
| Pruebas E2E aprobadas | 8/8 |
| Total de pruebas automatizadas aprobadas | 107 |
| Cobertura de sentencias | 99,83 % |
| Cobertura de ramas | 98,94 % |
| Cobertura de funciones | 100 % |
| Cobertura de líneas | 99,83 % |
| Errores de ESLint | 0 |
| Advertencias de ESLint | 0 |
| Vulnerabilidades detectadas en producción | 0 |
| Vulnerabilidades detectadas en desarrollo | 0 |
| Recomendaciones del docente incorporadas | 6/6 |
| Evidencias documentadas | 19 |

## Conclusión

El desarrollo de ActivaFit permitió consolidar los conocimientos adquiridos durante la asignatura Desarrollo Frontend II, integrando componentes React, servicios REST y GraphQL, administración del estado, persistencia local y herramientas de aseguramiento de calidad.

La incorporación de las recomendaciones de la semana anterior permitió mejorar la organización del código, separar responsabilidades, reducir duplicaciones y ampliar los escenarios de pruebas.

Los resultados obtenidos, correspondientes a 99 pruebas unitarias e integradas aprobadas, ocho pruebas end-to-end exitosas, una cobertura superior al 98 % en todos los indicadores y un análisis ESLint sin errores ni advertencias, evidencian el cumplimiento de los objetivos de calidad establecidos para esta evaluación sumativa.

Adicionalmente, se corrigieron las 18 vulnerabilidades moderadas detectadas inicialmente en las dependencias de desarrollo, obteniendo cero vulnerabilidades reportadas por npm audit tanto en producción como en desarrollo. Las pruebas posteriores permitieron comprobar que estas correcciones no afectaron los escenarios funcionales evaluados.

La publicación mediante GitHub Pages y GitHub Actions complementa el desarrollo, facilitando el acceso a la aplicación y automatizando su despliegue.

El proyecto demuestra la importancia de incorporar las pruebas automatizadas, la revisión de dependencias y las buenas prácticas de desarrollo como parte integral de la construcción de aplicaciones frontend mantenibles, confiables y seguras.

---

**Valeria Acevedo – Duoc UC**

Desarrollo Frontend II | PFY2202 | Semana 8