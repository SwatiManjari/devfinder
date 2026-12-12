# DevFinder — GitHub Explorer

DevFinder is a React-based GitHub profile explorer that allows users to search for GitHub accounts and explore their public repositories using the GitHub REST API.

## Features

- Search GitHub users by username.
- View profile information and statistics.
- Explore public repositories.
- View repository descriptions, programming languages, stars, and forks.
- Direct links to GitHub profiles and repositories.
- Loading and error states.
- Responsive repository grid layout.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- GitHub REST API
- Fetch API
- Docker
- Docker Compose
- Nginx

## Project Structure

```text
devfinder/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchSection.jsx
│   │   ├── ProfileCard.jsx
│   │   └── RepoCard.jsx
│   ├── services/
│   │   └── githubService.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── Dockerfile
├── Dockerfile.dev
├── .dockerignore
├── compose.yaml
├── compose.dev.yaml
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/SwatiManjari/devfinder.git
```

Navigate to the project directory:

```bash
cd devfinder
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Docker Setup

DevFinder supports separate production and development Docker environments.

### Production Environment

The production setup uses a multi-stage Docker build.

- Node.js builds the React application.
- Nginx serves the production build.
- The final image contains only the production files and Nginx.

Build the Docker image manually:

```bash
docker build -t devfinder:v1 .
```

Run the container:

```bash
docker run -d -p 8080:80 --name devfinder-container devfinder:v1
```

Alternatively, use Docker Compose:

```bash
docker compose up --build -d
```

Access the application:

`http://localhost:8080`

### Development Environment

The development setup uses Node.js and the Vite development server inside Docker.

It also uses bind mounts and Docker volumes to support live file updates and dependency isolation.

Build the development image manually:

```bash
docker build -f Dockerfile.dev -t devfinder-dev:v1 .
```

Run the development container manually:

```bash
docker run -d -p 5173:5173 --name devfinder-dev-container devfinder-dev:v1
```

Alternatively, use Docker Compose:

```bash
docker compose -f compose.dev.yaml up --build -d
```

Access the development application:

`http://localhost:5173`

Changes to local source files are reflected inside the container, allowing Vite Hot Module Replacement (HMR) to update the application during development.

### Docker Commands

Check running containers:

```bash
docker ps
```

View images:

```bash
docker images
```

View production logs:

```bash
docker compose logs -f
```

Stop production services:

```bash
docker compose stop
```

Stop and remove production containers:

```bash
docker compose down
```

Stop development services:

```bash
docker compose -f compose.dev.yaml down
```

## GitHub API

DevFinder uses the GitHub REST API to retrieve user and repository information.

Endpoints used:

```text
GET /users/{username}
GET /users/{username}/repos?sort=updated&per_page=100
```

No API key is required for basic public profile and repository searches. Unauthenticated requests are subject to GitHub API rate limits.

## Concepts Practised

- React components and props
- React state management with useState
- Fetch API and asynchronous JavaScript
- Working with REST APIs
- Conditional rendering
- Dynamic list rendering
- Docker images and containers
- Multi-stage Docker builds
- Dockerfile configuration
- Nginx
- Docker Compose
- Bind mounts and volumes
- Development and production environments
- Hot Module Replacement

## Design

The interface uses a minimal green colour palette with:

- Warm cream background
- Forest green primary colour
- Sage green secondary colour
- Mint accent colour
- White card surfaces
- Charcoal text

## Future Improvements

- Repository filtering and sorting
- Additional GitHub profile statistics
- Improved error handling

## Author

**Swati Manjari Panda**
