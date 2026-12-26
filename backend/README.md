# Job Portal — Backend

Spring Boot REST API backend for the Job Portal full-stack application.

## Technology Stack

- Java 25
- Spring Boot 4.2.0
- Spring Data JPA
- Hibernate ORM
- MySQL Connector/J
- TiDB Cloud
- Maven
- Jakarta Persistence
- JUnit 5

## Project Architecture

| Package | Responsibility |
|---|---|
| controller | REST API endpoints |
| entity | JPA entity classes |
| entity.enums | Domain enumeration types |
| entity.id | Composite primary key classes |
| repository | Spring Data JPA repositories |
| integration | Database integration tests |

## Database Architecture

- 8 relational tables
- 90 database columns
- 8 primary keys
- 9 foreign keys
- 7 additional unique constraints
- 18 CHECK constraints
- 17 explicitly defined non-unique indexes
- 32 expected logical indexes
- 7 JSON columns
- 71 development seed records

Database schema and seed scripts are available in the root `database/` directory.

## JPA Entity Mapping

The persistence layer includes eight entity classes, eight enum classes and two composite primary key classes.

Mapping features include:

- Explicit table and column mappings
- Lazy-loaded entity associations
- Composite primary keys using `@EmbeddedId` and `@MapsId`
- String-based enum persistence
- Hibernate JSON mapping
- BigDecimal salary values
- UTC timestamps with microsecond precision
- Entity lifecycle callbacks
- Password hash serialization protection

## Environment Configuration

Configure the following environment variables using GitHub Codespaces secrets or another secure environment configuration mechanism:

- `DB_URL`
- `DB_USERNAME`
- `DB_PASSWORD`

Never commit actual database credentials.

Hibernate uses `ddl-auto=validate` to validate the existing database schema without automatically modifying it.

## Run the Backend

```bash
./mvnw spring-boot:run
```

The backend runs on port 8080.

### Current REST Endpoint

```http
GET /
```

Expected response:

```text
Welcome to Job Portal Application!
```

## Build and Testing

Compile the backend:

```bash
./mvnw clean compile
```

Run the default test suite:

```bash
./mvnw clean test
```

Live database tests are opt-in and skipped by default unless `RUN_DB_INTEGRATION_TESTS=true` is configured.

Run the complete integration test suite against a dedicated development database containing the expected seed data:

```bash
RUN_DB_INTEGRATION_TESTS=true ./mvnw clean test
```

### Integration Test Coverage

| Test Coverage | Tests |
|---|---:|
| Entity mapping | 11 |
| Entity retrieval | 10 |
| JSON mapping | 10 |
| Enum mapping | 12 |
| Composite keys | 14 |
| Entity associations | 16 |
| Persistence and transaction rollback | 12 |
| **Integration tests subtotal** | **85** |
| Spring Boot application context | 1 |
| **Total** | **86** |

Persistence integration tests use transaction rollback to avoid retaining temporary test records.

Never execute these tests against a production database.

## Package the Application

```bash
./mvnw package -DskipTests
```

The executable Spring Boot JAR is generated in the `target/` directory.

## Development Status

Completed:

- Backend configuration
- Secure database connectivity
- Relational database schema
- Development seed data
- JPA entity mappings
- Hibernate schema validation
- Database integration testing
- Database integrity verification

Upcoming:

- Repository layer development
- DTOs and data mapping
- Service layer and business logic
- REST API controllers
- Request validation
- Global exception handling
- Search, filtering and pagination
- Authentication and authorization