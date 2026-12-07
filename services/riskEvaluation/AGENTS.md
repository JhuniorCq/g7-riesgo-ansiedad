# AGENTS.md

## 1. Contexto y tecnologías

Este microservicio crea y consulta evaluaciones de riesgo, solicita predicciones a un servicio externo y conserva los resultados, recomendaciones y explicaciones disponibles.

Tecnologías identificadas en el proyecto:

- Lenguaje: TypeScript.
- Entorno de ejecución: Node.js.
- API HTTP: Express.
- Persistencia: MySQL mediante `mysql2`.
- Validación: Zod.
- Autenticación: JWT mediante `jsonwebtoken`.
- Logging HTTP: Pino y `pino-http`.
- Observabilidad: OpenTelemetry.
- Pruebas: pruebas de Node.js ejecutadas con `tsx`.

Este servicio implementa arquitectura hexagonal. Estas instrucciones complementan las reglas generales de `services/AGENTS.md`; revisa también las instrucciones aplicables en los directorios superiores.

## 2. Arquitectura y organización

La estructura actual separa las responsabilidades en:

- `src/domain`: entidad `RiskEvaluation` y contratos de repositorio.
- `src/application`: casos de uso, cliente de predicción y errores.
- `src/infrastructure`: repositorios MySQL y clientes de predicción HTTP o simulados.
- `src/presentation`: rutas, controladores, DTO y middlewares.
- `src/config`: configuración, conexión a base de datos, logs y métricas.
- `src/tracing.ts`: configuración de trazas.
- `migrations`: cambios al esquema de la base de datos.
- `tests`: pruebas unitarias y de integración.

Aplica la arquitectura hexagonal siguiendo estas reglas:

1. Mantén el dominio y los casos de uso independientes de Express, MySQL y los clientes HTTP concretos.
2. Usa los contratos de repositorio y `AiPredictionClient` como puertos para las dependencias que necesita la aplicación.
3. Mantén las implementaciones MySQL y los clientes HTTP como adaptadores externos. El cliente simulado debe seguir el mismo contrato que el cliente real.
4. Los controladores y rutas reciben solicitudes y coordinan la interacción con la aplicación; no deben contener reglas de negocio ni consultas SQL.
5. Dirige las dependencias hacia el dominio y la aplicación. No hagas que el núcleo dependa de infraestructura o presentación.
6. Antes de mover responsabilidades o agregar abstracciones, revisa el código existente y justifica la necesidad.

## 3. Evaluaciones y predicciones

1. Valida los datos de entrada mediante los DTO y mecanismos existentes antes de ejecutar casos de uso o llamar a servicios externos.
2. Los casos de uso deben solicitar predicciones mediante `AiPredictionClient`, sin depender de las implementaciones HTTP o simuladas.
3. Si cambia el contrato de predicción, revisa sus tipos, implementaciones del cliente, casos de uso y consumidores involucrados.
4. Presenta los resultados como evaluaciones y recomendaciones del sistema; no los describas como diagnósticos médicos.
5. `shapExplanation` es opcional. Conserva el manejo de resultados sin esa explicación y la compatibilidad con evaluaciones anteriores.
6. Evita incluir datos sensibles de las evaluaciones en logs, métricas o respuestas que no los necesiten.

## 4. Persistencia e integración

1. Accede a MySQL mediante los contratos de repositorio y sus adaptadores de infraestructura.
2. Este servicio es responsable de sus evaluaciones. No consultes directamente la base de datos de `users`; usa los contratos de integración existentes.
3. Usa consultas parametrizadas y conserva el mapeo entre la base de datos, las entidades y las respuestas.
4. Antes de cambiar el esquema, revisa las migraciones existentes y actualiza `migrations/README.md` cuando cambien los pasos de aplicación.
5. Comprueba si una migración ya fue aplicada antes de recomendar o ejecutar su aplicación.

## 5. Seguridad y observabilidad

1. Mantén los middlewares de autenticación y autorización en las rutas protegidas.
2. Valida permisos en el servidor; no confíes en roles o identificadores enviados directamente por el cliente.
3. Maneja los errores sin exponer detalles internos de MySQL, tokens o servicios externos.
4. Usa los mecanismos existentes de logging, métricas y trazas. No registres secretos ni información personal o sensible de las evaluaciones.

## 6. Cambios y verificación

1. Revisa las rutas, DTO, controladores, casos de uso, contratos, adaptadores y repositorios relacionados antes de implementar cambios.
2. Limita los cambios al requerimiento y evita refactorizaciones generales o dependencias nuevas innecesarias.
3. Si modificas un endpoint, revisa si también corresponde actualizar su especificación OpenAPI.
4. Desde `services/riskEvaluation`, los comandos disponibles son:
   - `npm test`: ejecuta las pruebas configuradas.
   - `npm run typecheck`: revisa tipos, incluidos los de las pruebas.
   - `npm run build`: compila el servicio.
5. Informa los archivos modificados y las verificaciones que realmente ejecutaste.
