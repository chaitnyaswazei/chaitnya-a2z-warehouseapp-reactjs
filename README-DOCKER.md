# Docker Setup Guide - A2Z Warehouse Management Application

This guide will help you quickly deploy and develop the A2Z Warehouse Management Application using Docker.

## Prerequisites

- **Docker Desktop** installed ([Download here](https://www.docker.com/products/docker-desktop))
- **Docker Compose** (included with Docker Desktop)
- **No Node.js installation required** - Everything runs in Docker!

## Quick Start (Development Mode)

### 1. Build the Docker image

```bash
docker-compose build
```

### 2. Start the development server

```bash
docker-compose up warehouse-app-dev
```

Or run in detached mode (background):

```bash
docker-compose up -d warehouse-app-dev
```

### 3. Access the application

Open your browser and navigate to:

```
http://localhost:3010
```

### 4. Stop the containers

```bash
docker-compose down
```

---

## Development Workflow

### Hot Module Replacement (HMR)

The development setup includes hot-reload, so your code changes will be reflected instantly in the browser without rebuilding the container.

**What triggers hot-reload:**
- ✅ Changes to `.tsx`, `.ts` files
- ✅ Changes to `.css` files
- ✅ Changes to `index.html`
- ✅ Changes to components and pages

**What requires a rebuild:**
- ❌ Changes to `package.json` (new dependencies)
- ❌ Changes to `Dockerfile`
- ❌ Changes to `docker-compose.yml`

### Rebuilding After Dependency Changes

If you modify `package.json` or install new npm packages:

```bash
docker-compose up --build warehouse-app-dev
```

### Viewing Logs

```bash
# View logs (follow mode)
docker-compose logs -f warehouse-app-dev

# View last 100 lines
docker-compose logs --tail=100 warehouse-app-dev
```

### Accessing Container Shell

```bash
docker-compose exec warehouse-app-dev sh
```

Inside the container you can run:

```bash
# Check Node version
node --version

# List installed packages
npm list --depth=0

# Run build manually
npm run build
```

### Restarting the Container

```bash
docker-compose restart warehouse-app-dev
```

---

## Production Mode (Optional)

For testing the production build locally:

### 1. Build and run production container

```bash
docker-compose --profile production up --build warehouse-app-prod
```

### 2. Access production build

```
http://localhost:8080
```

### 3. Health Check

```
http://localhost:8080/health
```

---

## Troubleshooting

### Port Already in Use

If port 3010 is already in use, stop the local Vite dev server:

```bash
# On Windows (Git Bash)
taskkill //F //IM node.exe

# On Linux/Mac
pkill -f vite
```

Or modify the port in `docker-compose.yml`:

```yaml
ports:
  - "3011:3010"  # Change 3011 to any available port
```

### Container Won't Start

```bash
# Remove all containers and rebuild
docker-compose down
docker-compose build --no-cache
docker-compose up warehouse-app-dev
```

### Hot-Reload Not Working

If code changes aren't reflecting:

1. Check if volumes are mounted correctly:
   ```bash
   docker-compose exec warehouse-app-dev ls -la /app/src
   ```

2. Restart the container:
   ```bash
   docker-compose restart warehouse-app-dev
   ```

3. Rebuild with no cache:
   ```bash
   docker-compose up --build --force-recreate warehouse-app-dev
   ```

### Permission Issues (Linux/Mac)

If you encounter permission issues with mounted volumes:

```bash
# Fix file ownership
sudo chown -R $USER:$USER .
```

---

## Architecture

### Multi-Stage Dockerfile

The `Dockerfile` uses a multi-stage build:

1. **Development Stage** (`development`):
   - Node.js 20 Alpine Linux
   - Installs all dependencies
   - Runs Vite dev server on port 3010
   - Hot-reload enabled via volume mounting

2. **Build Stage** (`build`):
   - Optimizes and builds production bundle
   - Output directory: `/build`

3. **Production Stage** (`production`):
   - Nginx Alpine (lightweight ~30MB)
   - Serves static files from `/build`
   - Gzip compression enabled
   - Security headers configured

### Volume Mounts (Development)

```yaml
volumes:
  - ./src:/app/src                    # Source code (hot-reload)
  - ./index.html:/app/index.html      # Entry HTML
  - ./vite.config.ts:/app/vite.config.ts  # Vite configuration
  - /app/node_modules                 # Keep node_modules in container
```

---

## Docker Commands Cheat Sheet

```bash
# Build containers
docker-compose build

# Start development server
docker-compose up warehouse-app-dev

# Start in background
docker-compose up -d warehouse-app-dev

# Stop containers
docker-compose down

# View logs
docker-compose logs -f warehouse-app-dev

# Restart container
docker-compose restart warehouse-app-dev

# Rebuild and start
docker-compose up --build warehouse-app-dev

# Remove all containers and volumes
docker-compose down -v

# Access container shell
docker-compose exec warehouse-app-dev sh

# Production build
docker-compose --profile production up warehouse-app-prod
```

---

## Configuration Files

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage build definition (dev + prod) |
| `docker-compose.yml` | Service orchestration |
| `.dockerignore` | Excludes files from Docker build context |
| `nginx.conf` | Production web server configuration |
| `vite.config.ts` | Vite settings (port 3010, host 0.0.0.0) |
| `.env.example` | Environment variable template |

---

## Environment Variables

Currently, the application is frontend-only and doesn't require environment variables. The `.env.example` file provides a template for future API integration.

To use environment variables:

1. Copy `.env.example` to `.env`
2. Modify values as needed
3. Rebuild container

---

## Performance

### Image Sizes

- **Development Image**: ~330 MB (Node.js 20 + dependencies)
- **Production Image**: ~30 MB (Nginx + optimized build)

### Build Times

- **First build**: 2-5 minutes (downloading dependencies)
- **Subsequent builds**: 10-30 seconds (cached layers)
- **Hot-reload**: Instant (<100ms)

---

## Tech Stack

- **React** 18.3.1
- **TypeScript** 5.x
- **Vite** 6.3.5 (SWC for fast refresh)
- **Tailwind CSS** (inline configuration)
- **Radix UI** components
- **Recharts** for data visualization
- **Docker** for containerization

---

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Docker Build

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Build Docker image
        run: docker build --target production -t warehouse-app:latest .

      - name: Run tests (optional)
        run: docker run warehouse-app:latest npm test
```

---

## FAQ

### Q: Do I need to install Node.js locally?
**A:** No! Everything runs inside Docker containers.

### Q: Can I use this on Windows?
**A:** Yes! Docker Desktop works on Windows, Mac, and Linux. We recommend using Git Bash or WSL2 on Windows.

### Q: Will hot-reload work on Windows?
**A:** Yes, with `watch.usePolling: true` in `vite.config.ts`, hot-reload works across all platforms.

### Q: How do I add new npm packages?
**A:**
1. Modify `package.json` locally
2. Rebuild: `docker-compose up --build warehouse-app-dev`

### Q: Can I run tests in Docker?
**A:** Yes, add test scripts to `package.json` and run:
```bash
docker-compose exec warehouse-app-dev npm test
```

### Q: How do I debug in Docker?
**A:** Use browser DevTools as usual. The source maps work correctly with hot-reload.

---

## Support

For issues or questions:
1. Check the [Troubleshooting](#troubleshooting) section
2. View container logs: `docker-compose logs -f warehouse-app-dev`
3. Access container shell: `docker-compose exec warehouse-app-dev sh`

---

**Happy coding! 🚀**
