# AGENTS.md

## 1. Contexto y tecnologías

Este microservicio administra las cuentas, la autenticación y los datos de perfil de los usuarios.

Tecnologías identificadas en el proyecto:

- Lenguaje: TypeScript.
- Entorno de ejecución: Node.js.
- API HTTP: Express.
- Persistencia: MySQL mediante `mysql2`.
- Validación: Zod.
- Autenticación: JWT mediante `jsonwebtoken`.
- Hash de contraseñas: `bcrypt`.

Este servicio implementa arquitectura hexagonal. Estas instrucciones complementan las reglas generales de `services/AGENTS.md`; revisa también las instrucciones aplicables en los directorios superiores.

## 2. Arquitectura y organización

La estructura actual separa las responsabilidades en:

- `src/domain`: entidad `User` y contrato `UserRepository`.
- `src/application`: casos de uso, errores y servicios de aplicación.
- `src/infrastructure`: repositorio MySQL y adaptadores para contraseñas y tokens.
- `src/presentation`: rutas, controladores, DTO y middlewares.
- `src/config`: configuración del servicio y conexión a la base de datos.

Aplica la arquitectura hexagonal siguiendo estas reglas:

1. Mantén el dominio y los casos de uso independientes de Express, MySQL, JWT y otros detalles técnicos.
2. Usa contratos del dominio o de aplicación como puertos para las dependencias que necesitan los casos de uso.
3. Mantén las implementaciones técnicas —como MySQL, bcrypt y JWT— en adaptadores externos.
4. Los controladores y rutas reciben solicitudes y coordinan la interacción con la aplicación; no deben contener reglas de negocio ni consultas SQL.
5. Dirige las dependencias hacia el dominio y la aplicación. No hagas que el núcleo dependa de infraestructura o presentación.
6. Antes de mover responsabilidades o agregar abstracciones, revisa el código existente y justifica la necesidad.

## 3. Usuarios, credenciales y permisos

1. Conserva los roles existentes: `ESTUDIANTE`, `PERSONAL_UNAYOE` y `ADMINISTRADOR`. Antes de cambiar roles o permisos, revisa sus usos en rutas, middlewares y consumidores.
2. Usa los mecanismos existentes para procesar contraseñas. Nunca guardes, devuelvas ni registres contraseñas en texto plano.
3. Mantén la autenticación JWT y valida los permisos en el servidor. No confíes en roles o identificadores enviados por el cliente.
4. Usa los DTO de presentación para definir las respuestas y excluye contraseñas, hashes y datos internos.
5. Valida las entradas antes de ejecutar casos de uso o persistir cambios, siguiendo los patrones existentes.
6. La búsqueda por código de usuario permite la integración con otros componentes. Conserva el propósito y los datos expuestos por su contrato.

## 4. Persistencia e integración

1. Accede a MySQL mediante `UserRepository` y su adaptador de infraestructura. No ubiques consultas SQL en controladores o casos de uso.
2. Usa consultas parametrizadas y conserva la correspondencia entre los registros de MySQL y la entidad `User`.
3. Este microservicio es responsable de sus datos. Otros servicios deben integrarse mediante APIs o contratos acordados, no accediendo directamente a su base de datos.
4. Antes de cambiar rutas, respuestas, roles o campos persistidos, analiza el impacto en sus consumidores.

## 5. Cambios y verificación

1. Limita los cambios al requerimiento y evita refactorizaciones generales o dependencias nuevas innecesarias.
2. Si modificas un endpoint, revisa si también corresponde actualizar su especificación OpenAPI.
3. Desde `services/users`, `npm run build` ejecuta la compilación de TypeScript.
4. El script `npm test` actualmente no ejecuta pruebas funcionales; revisa `package.json` antes de reportar verificaciones.
5. Informa los archivos modificados y las verificaciones que realmente ejecutaste.
