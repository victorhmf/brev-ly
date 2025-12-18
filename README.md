# Brev-ly

A URL shortening service with a React frontend and Node.js backend API.

## Project Overview

Brev-ly is a full-stack application for managing shortened URLs. The project consists of:

- **Backend**: Fastify-based API with PostgreSQL database
- **Frontend**: React SPA built with Vite

## Prerequisites

### Backend Requirements
- Docker (version 27 or higher)
- Docker Compose

### Frontend Requirements
- Node.js 24
- pnpm

## Backend Setup

### 1. Install Docker and Docker Compose

Make sure you have Docker version 27 or higher and Docker Compose installed on your system.

### 2. Set Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
PORT=3333
NODE_ENV=development

# Database
# When running inside Docker, use 'pg' as the hostname (service name)
# When running outside Docker, use 'localhost' as the hostname
DATABASE_URL=postgres://docker:docker@pg:5432/brev-ly

# Cloudflare
CLOUDFLARE_ACCOUNT_ID=your_cloudflare_account_id
CLOUDFLARE_ACCESS_KEY_ID=your_cloudflare_access_key_id
CLOUDFLARE_ACCESS_SECRET_ACCESS_KEY=your_cloudflare_secret_access_key
CLOUDFARE_BUCKET=your_bucket_name
CLOUDFARE_PUBLIC_URL=https://your_public_url.com
```

**Important**: The `DATABASE_URL` format depends on where you're running the application:

- **Inside Docker** (when using `docker-compose exec`): Use `postgres://docker:docker@pg:5432/brev-ly`
  - The hostname `pg` is the service name in docker-compose.yml
  - Port `5432` is the internal container port

- **Outside Docker** (running locally on your machine): Use `postgres://docker:docker@localhost:5432/brev-ly`
  - The hostname `localhost` refers to your local machine
  - Port `5432` is the exposed port from docker-compose.yml

The PostgreSQL service configuration in `docker-compose.yml` uses:
- User: `docker`
- Password: `docker`
- Database: `brev-ly`
- Port mapping: `5432:5432` (host:container)

### 3. Build and Run Docker Images

Navigate to the `server` directory and build/run the containers:

```bash
cd server
docker-compose up --build
```

This will:
- Build the API service using the development Dockerfile
- Start the PostgreSQL database
- Run the API in development mode with hot reload

The API will be available at `http://localhost:3333`

### 4. Run Migrations

Once the containers are running, execute the database migrations:

```bash
docker-compose exec api pnpm run db:migrate
```

Or if running locally (outside Docker):

```bash
cd server
pnpm run db:migrate
```

**Troubleshooting**: If you encounter errors when running migrations inside Docker, ensure your `.env` file uses `pg` as the hostname in `DATABASE_URL` (e.g., `postgres://docker:docker@pg:5432/brev-ly`). The service name `pg` allows containers in the same Docker network to communicate.

### 5. Running Tests

To run the test suite:

```bash
docker-compose exec api pnpm run test
```

Or if running locally (outside Docker):

```bash
cd server
pnpm test
```

To run tests in watch mode:

```bash
pnpm test:watch
```

**Note**: Tests will automatically run migrations before execution (via the `pretest` script).

### 6. Build

To build the production version:

```bash
cd server
pnpm build
```

The built files will be in the `dist` directory. To run the production build:

```bash
pnpm start
```

## Frontend Setup

### 1. Install Node.js 24

Make sure you have Node.js version 24 installed. You can check your version with:

```bash
node --version
```

### 2. Install pnpm

If you don't have pnpm installed, install it globally:

```bash
npm install -g pnpm
```

### 3. Set Environment Variables

Create a `.env` file in the `web` directory (optional):

```env
VITE_API_BASE_URL=http://localhost:3333
```

**Note**: If not set, the API base URL defaults to `http://localhost:3333`.

### 4. Install Dependencies

Navigate to the `web` directory and install dependencies:

```bash
cd web
pnpm install
```

### 5. Run the Project

Start the development server:

```bash
pnpm dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### 6. Build

To build the production version:

```bash
pnpm build
```

The built files will be in the `dist` directory. To preview the production build:

```bash
pnpm preview
```

## Project Structure

```
brev-ly/
├── server/          # Backend API
│   ├── src/
│   │   ├── app/     # Application logic (use cases, errors)
│   │   ├── infra/   # Infrastructure (HTTP, DB, storage)
│   │   └── shared/  # Shared utilities
│   └── docker/      # Docker configuration
└── web/             # Frontend React application
    └── src/
        ├── components/
        ├── pages/
        └── lib/     # API client and utilities
```

## Development

### Backend Development

The backend runs in development mode with hot reload when using Docker Compose. Changes to the code will automatically restart the server.

### Frontend Development

The frontend uses Vite for fast development with HMR (Hot Module Replacement). Changes will be reflected immediately in the browser.

## Additional Commands

### Backend

- `pnpm db:generate` - Generate new database migrations
- `pnpm db:studio` - Open Drizzle Studio to view database

### Frontend

- `pnpm lint` - Run linter
- `pnpm format` - Format code
- `pnpm check` - Run linter and formatter checks
- `pnpm check:fix` - Fix linting and formatting issues

## License

ISC

