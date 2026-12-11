# DevFinder — GitHub Explorer

A React-based GitHub profile explorer that allows users to search for GitHub developers and explore their public profiles and repositories.

## Features

- **GitHub Profile Search:** Search developers using their GitHub username.
- **Developer Profiles:** View profile pictures, names, usernames, bios, and locations.
- **Profile Statistics:** Explore followers, following, and public repository counts.
- **Repository Explorer:** Browse a developer's public repositories.
- **Repository Details:** View repository descriptions, programming languages, stars, and forks.
- **Direct GitHub Links:** Visit developer profiles and individual repositories.
- **Loading & Error Handling:** Feedback while fetching data and when requests fail.
- **Responsive Layout:** Adaptable repository grid for smaller screens.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- GitHub REST API
- Fetch API

## Design

DevFinder uses a minimal, nature-inspired visual theme featuring:

- Forest green
- Sage green
- Soft mint
- Warm cream
- Clean typography and subtle hover effects

## Project Structure

```text
devfinder/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchSection.jsx
│   │   ├── ProfileCard.jsx
│   │   └── RepoCard.jsx
│   │
│   ├── services/
│   │   └── githubService.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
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
git clone YOUR_REPOSITORY_URL
```

Navigate into the project directory:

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

Open the local URL provided by Vite.

## GitHub API

DevFinder uses GitHub's public REST API.

**User Profile Endpoint**

```text
https://api.github.com/users/USERNAME
```

**User Repositories Endpoint**

```text
https://api.github.com/users/USERNAME/repos
```

No authentication is required for the basic public endpoints used in this project. Unauthenticated requests are subject to GitHub API rate limits.

## Concepts Practised

- React functional components
- React Hooks (`useState`)
- Props and component reusability
- Event handling
- Conditional rendering
- Rendering lists with `.map()`
- Asynchronous JavaScript
- `async/await`
- Fetch API
- Error handling with `try/catch/finally`
- REST API integration

## Docker

Docker containerisation is planned as the next development milestone.

## Future Improvements

- Docker containerisation
- Docker Compose
- Further UI and usability improvements

## Author

**Swati Manjari Panda**
