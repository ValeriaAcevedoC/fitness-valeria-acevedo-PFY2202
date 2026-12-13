# ActivaFit – Seguimiento de entrenamientos

## Información del proyecto

- **Estudiante:** Valeria Acevedo
- **Institución:** Duoc UC
- **Asignatura:** Desarrollo Frontend II (PFY2202)
- **Semana:** 8
- **Evaluación:** Sumativa
- **Actividad:** Desarrollando componentes frontend con calidad en el código

## Aplicación publicada

- [ActivaFit - GitHub Pages](https://valeriaacevedoc.github.io/fitness-valeria-acevedo-PFY2202/)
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
| Jest | Ejecución de pruebas unitarias. |
| Babel | Transformación de JavaScript y JSX. |
| React Testing Library | Pruebas de componentes, hooks e interacciones. |
| Cypress | Ejecución de pruebas end-to-end. |
| ESLint | Análisis estático y calidad del código. |
| Git y GitHub | Control de versiones y publicación del proyecto. |

## Arquitectura y organización del proyecto

La aplicación utiliza una arquitectura modular, separando los componentes de presentación, servicios, hooks, almacenamiento y utilidades.

```text
fitness-valeria-acevedo-PFY2202/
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

- Método: GET
- Endpoint: `/api/entrenamientos`

Cada entrenamiento contiene un identificador, título, duración y categoría.

Los datos obtenidos permiten construir dinámicamente el listado y aplicar filtros según la categoría seleccionada.

### API GraphQL

Se utiliza una API GraphQL simulada para consultar la información detallada de cada entrenamiento.

- Método: POST
- Endpoint: `/api/graphql`
- Operación: `DetalleEntrenamiento`

La consulta obtiene el título, categoría, duración, calorías estimadas y ejercicios asociados, incluyendo sus series y repeticiones.

Las calorías corresponden a valores simulados con fines académicos.

### Configuración de MSW

MSW se inicializa antes del renderizado de React, garantizando que las peticiones sean interceptadas desde el inicio de la aplicación.

Se utilizan manejadores compartidos entre el navegador y las pruebas automatizadas, manteniendo la consistencia de las respuestas simuladas.

La latencia es configurable mediante la variable `VITE_MOCK_DELAY_MS`.

| Entorno | Latencia predeterminada |
|---|---:|
| Desarrollo | 300 ms |
| Pruebas unitarias | 0 ms |
| Pruebas E2E | 0 ms |

## Manejo de errores y validación de datos

Los servicios REST y GraphQL utilizan la función compartida `solicitarJson`, que centraliza el manejo de peticiones y errores.

Se implementaron los siguientes mecanismos:

- Timeout configurable de 8 segundos.
- Cancelación mediante AbortController.
- Manejo de errores HTTP 404, 500 y otros estados no exitosos.
- Detección de respuestas JSON inválidas.
- Validación de la estructura de los datos recibidos.
- Manejo de errores específicos de GraphQL.
- Traducción de fallos de conexión a mensajes comprensibles en español.
- Preservación de la causa original del error cuando corresponde.
- Limpieza de temporizadores y listeners.
- Recuperación mediante el botón Reintentar.

## Hooks reutilizables y caché independiente

La lógica de consulta se encuentra separada de los componentes de presentación mediante los siguientes hooks:

- `useConsulta`: administra los estados de carga, resultados, errores, cancelaciones, caché y reintentos.
- `useEntrenamientos`: obtiene el listado de entrenamientos.
- `useDetalleEntrenamiento`: consulta los detalles individuales.
- `usePlan`: proporciona acceso al contexto del plan personal.

La caché se implementa mediante el módulo independiente `crearCache`, que permite almacenar información por clave, configurar su expiración e invalidar registros.

Su duración predeterminada es de cinco minutos. Las pruebas utilizan instancias independientes, evitando modificar el estado de la caché de producción.

## Administración del plan personal

Se utiliza Context API para compartir el estado del plan personal entre las diferentes páginas de la aplicación.

El usuario puede agregar entrenamientos, cambiar su estado, eliminarlos y consultar el porcentaje de cumplimiento.

La información se almacena mediante localStorage, permitiendo recuperar los entrenamientos registrados después de recargar la página.

Las operaciones de almacenamiento están desacopladas de los componentes y admiten la inyección de almacenamientos simulados para facilitar las pruebas.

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

Se utilizaron consultas por rol, userEvent, within, renderHook, MemoryRouter y manejadores personalizados de MSW.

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

## Cobertura de código

Las instrucciones establecen una cobertura mínima del 70 % en sentencias, funciones y líneas. La pauta de evaluación establece un 90 % de cobertura para alcanzar el máximo nivel de logro en este criterio.

Los resultados obtenidos superan ambos objetivos.

| Indicador | Cobertura obtenida |
|---|---:|
| Statements | 99,83 % |
| Branches | 98,94 % |
| Functions | 100 % |
| Lines | 99,83 % |

Adicionalmente, se configuraron umbrales mínimos en Jest para evitar regresiones de cobertura:

- Statements: 95 %.
- Branches: 90 %.
- Functions: 95 %.
- Lines: 95 %.

La medición considera los componentes, páginas, servicios, hooks, contexto, caché y utilidades. Se excluyen los archivos de pruebas, mocks y el punto de entrada main.jsx, cuyo funcionamiento se verifica mediante las pruebas E2E.

El informe HTML se genera en `coverage/lcov-report/index.html`.

Las líneas 76 y 77 de solicitarJson.js permanecen sin cobertura. No obstante, los resultados superan ampliamente los umbrales establecidos.

## Pruebas end-to-end con Cypress

Cypress fue configurado para ejecutar pruebas en Chrome, utilizando un viewport de 1280 × 800, grabación de video, capturas automáticas ante fallos y aislamiento entre pruebas.

Se implementaron ocho pruebas E2E, superando las cuatro solicitadas en las instrucciones.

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

**Resultado final: 8 pruebas aprobadas y 0 fallidas.**

Las pruebas utilizan comprobaciones automáticas de Cypress, sin incorporar esperas fijas innecesarias.

El video de ejecución se genera en `cypress/videos/activafit.cy.js.mp4`.

## Calidad del código con ESLint

Se utilizó ESLint para verificar la consistencia y calidad del código fuente.

Se excluyeron únicamente archivos generados automáticamente, como los informes de cobertura, archivos de compilación, grabaciones de Cypress y el Service Worker generado por MSW.

Comando de verificación:

```bash
npm run lint -- --max-warnings 0
```

Resultados:

- Errores: 0.
- Advertencias: 0.

## Compilación y auditoría de dependencias

La aplicación fue compilada correctamente mediante Vite, generando los archivos de producción en la carpeta dist.

Durante la compilación se presentó una advertencia de optimización relacionada con el tamaño del archivo JavaScript generado. Esta advertencia no impidió completar la compilación.

### Auditoría de seguridad

| Indicador | Resultado |
|---|---:|
| Vulnerabilidades en dependencias de producción | 0 |
| Vulnerabilidades moderadas en desarrollo | 18 |
| Vulnerabilidades altas | 0 |
| Vulnerabilidades críticas | 0 |

Las vulnerabilidades moderadas corresponden a dependencias indirectas relacionadas con minimatch.

Se decidió mantener las versiones actuales de las herramientas de desarrollo para evitar cambios incompatibles en Babel y Jest. Las vulnerabilidades permanecen identificadas como una oportunidad de mantenimiento futuro.

## Instalación y ejecución del proyecto

### Clonar el repositorio

```bash
git clone https://github.com/ValeriaAcevedoC/fitness-valeria-acevedo-PFY2202.git
cd fitness-valeria-acevedo-PFY2202
```

### Instalar dependencias

```bash
npm install
```

### Ejecutar la aplicación

```bash
npm run dev
```

Abrir en el navegador:

`http://localhost:5173/`

### Ejecutar pruebas unitarias

```bash
npm test -- --runInBand
```

### Generar informe de cobertura

```bash
npm run test:coverage -- --runInBand
```

### Verificar la calidad del código

```bash
npm run lint -- --max-warnings 0
```

### Ejecutar pruebas E2E

En una primera terminal:

```bash
npm run dev:e2e
```

En una segunda terminal:

```bash
npm run e2e -- --browser chrome
```

Para utilizar la interfaz gráfica de Cypress:

```bash
npm run e2e:open
```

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

Las evidencias del desarrollo, funcionamiento y calidad del proyecto se encuentran en la carpeta `evidencias`.

| N.º | Evidencia | Archivo |
|---|---|---|
| 01 | Resultados de Jest y cobertura. | [Ver evidencia](evidencias/01_cobertura_jest.png) |
| 02 | Validación de ESLint. | [Ver evidencia](evidencias/02_validacion_eslint.png) |
| 03 | Compilación de producción. | [Ver evidencia](evidencias/03_compilacion_produccion.png) |
| 04 | Auditoría de producción. | [Ver evidencia](evidencias/04_auditoria_produccion.png) |
| 05 | Auditoría de desarrollo. | [Ver evidencia](evidencias/05_auditoria_desarrollo.png) |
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

## Conclusión

El desarrollo de ActivaFit permitió consolidar los conocimientos adquiridos durante la asignatura Desarrollo Frontend II, integrando componentes React, servicios REST y GraphQL, administración del estado, persistencia local y herramientas de aseguramiento de calidad.

La incorporación de las recomendaciones de la semana anterior permitió mejorar la organización del código, separar responsabilidades, reducir duplicaciones y ampliar los escenarios de pruebas.

Los resultados obtenidos, correspondientes a 99 pruebas unitarias e integradas aprobadas, ocho pruebas end-to-end exitosas, una cobertura superior al 98 % en todos los indicadores y un análisis ESLint sin errores ni advertencias, evidencian el cumplimiento de los objetivos de calidad establecidos para esta evaluación sumativa.

El proyecto demuestra la importancia de incorporar las pruebas automatizadas y las buenas prácticas de desarrollo como parte integral de la construcción de aplicaciones frontend.

---

**Valeria Acevedo – Duoc UC**

Desarrollo Frontend II | PFY2202 | Semana 8