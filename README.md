# Cocompetence Monorepo

A modern authentication system built with Next.js, Better Auth, and a monorepo architecture using Bun workspaces.

## 📁 Project Structure

This project uses a monorepo architecture with two main directories:

### `apps/` - Applications

The `apps` directory contains deployable applications. Each app can consume shared packages from the `packages` directory.

#### **site**
The main Next.js web application with authentication functionality.

- **Framework**: Next.js 15 (App Router)
- **UI**: React 18 with Tailwind CSS & Radix UI components
- **Authentication**: Better Auth integration
- **Features**:
  - Login & Registration pages
  - Protected dashboard routes
  - Session management
  - Middleware-based route protection
- **Dependencies**: Consumes `@repo/db`, `@repo/cache`, and `@repo/env` packages

### `packages/` - Shared Packages

The `packages` directory contains reusable packages that can be shared across multiple apps. This follows a modular architecture pattern.

#### **@repo/db**
Database layer using Drizzle ORM.

- **Purpose**: Database schema, migrations, and connection management
- **Tech Stack**: 
  - Drizzle ORM for type-safe database queries
  - PostgreSQL as the database
  - Drizzle Kit for schema generation
- **Exports**: Database client, schema definitions, and query utilities

#### **@repo/cache**
Caching layer using Redis.

- **Purpose**: Centralized caching solution for session management and data caching
- **Tech Stack**: Redis client
- **Exports**: Cache utilities and Redis connection

#### **@repo/env**
Environment variable management.

- **Purpose**: Type-safe environment variable validation and access
- **Tech Stack**: 
  - T3 Env for runtime validation
  - Zod for schema validation
- **Exports**: Validated environment variables used across all apps and packages

## 🐳 Docker Setup

The project includes a Docker Compose configuration for local development, providing all necessary infrastructure services.

### Services

#### **PostgreSQL Database** (`db`)
- **Image**: `postgres:latest`
- **Port**: `5432`
- **Purpose**: Main database for storing user data, authentication records, and application data
- **Persistence**: Data is persisted in the `pgdata` volume

#### **Redis Cache** (`redis`)
- **Image**: `redis:alpine`
- **Port**: `6379`
- **Purpose**: Session storage, caching layer for improved performance
- **Features**: 
  - AOF (Append Only File) persistence enabled
  - Data persisted in `redis_data` volume

#### **pgAdmin** (`pgadmin`)
- **Image**: `dpage/pgadmin4:latest`
- **Port**: `8080`
- **Purpose**: Web-based PostgreSQL administration interface
- **Access**: 
  - URL: `http://localhost:8080`

### Starting Docker Services

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes (will delete data)
docker-compose down -v
```

### Connecting to Services

**PostgreSQL Connection String:**
```
postgresql://user:password@localhost:port_number/db_name
```

**Redis Connection:**
```
redis://localhost:6379
```

**pgAdmin:**
- Navigate to `http://localhost:8080`
- Login with the credentials
- Add server with hostname: `db` (Docker internal network)

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) >= 1.0.0
- [Docker](https://www.docker.com/) & Docker Compose
- Node.js >= 20 (for compatibility)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Cocompetence
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp env.sample .env
   # Edit .env with your configuration
   ```

4. **Start Docker services**
   ```bash
   docker-compose up -d
   ```

5. **Generate database schema**
   ```bash
   bun run db:generate
   ```

6. **Run the development server**
   ```bash
   bun run dev
   ```

The application will be available at `http://localhost:3000`

## 📝 Available Scripts

From the root directory:

- `bun run dev` - Start the development server for the site app
- `bun run build` - Build all packages and apps
- `bun run type-check` - Run TypeScript type checking across all workspaces
- `bun run db:generate` - Generate database migrations

## 🏗️ Architecture Benefits

### Monorepo Advantages

1. **Code Sharing**: Shared packages (`@repo/*`) eliminate code duplication
2. **Consistent Tooling**: Single TypeScript config, shared dependencies
3. **Atomic Changes**: Update packages and apps together in a single commit
4. **Type Safety**: Full TypeScript support across package boundaries
5. **Faster CI/CD**: Bun workspaces enable efficient dependency management

### Package Organization

- **Separation of Concerns**: Each package has a single, well-defined responsibility
- **Reusability**: Packages can be easily consumed by multiple apps
- **Maintainability**: Changes to packages automatically propagate to consuming apps
- **Testability**: Packages can be tested in isolation

## 🔧 Technology Stack

- **Runtime**: Bun
- **Framework**: Next.js 15 (App Router)
- **Authentication**: Better Auth
- **Database**: PostgreSQL with Drizzle ORM
- **Cache**: Redis
- **UI**: Tailwind CSS + Radix UI + shadcn/ui components
- **Validation**: Zod
- **Forms**: React Hook Form
- **Type Safety**: TypeScript

## 📦 Workspace Dependencies

The project uses Bun workspaces with the `workspace:*` protocol for internal package references, ensuring all packages use the local versions during development.

```json
{
  "dependencies": {
    "@repo/db": "workspace:*",
    "@repo/cache": "workspace:*",
    "@repo/env": "workspace:*"
  }
}
```

## 🔐 Authentication

This project uses [Better Auth](https://www.better-auth.com/) for authentication. Better Auth provides:

- Type-safe authentication
- Session management
- Multiple authentication strategies
- Built-in security best practices
- Seamless integration with modern frameworks

## 📚 Additional Resources

- [Bun Documentation](https://bun.sh/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Better Auth Documentation](https://www.better-auth.com/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/)
- [Docker Documentation](https://docs.docker.com/)

## 📄 License

This project is licensed under the terms of the **MIT** license.
