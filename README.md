# NodeJS Kubernetes User Service

This project demonstrates a simple NodeJS REST API deployed to Kubernetes.
The goal is to showcase hands-on experience with NodeJS, containerization, and Kubernetes fundamentals.

---

## Architecture Overview

Client  
→ Kubernetes Service  
→ NodeJS Pods (Deployment, multiple replicas)

The application exposes REST endpoints and a health check suitable for Kubernetes environments.

---

## Tech Stack

- NodeJS (18 LTS)
- Express.js
- Containerized using Docker-compatible tooling (Podman)
- Kubernetes (local cluster using KIND)

---

## API Endpoints

- `GET /health` – Health check
- `POST /api/users` – Create a user
- `GET /api/users` – List users

---

## Prerequisites

- NodeJS 18+
- Docker-compatible container runtime
- kubectl
- kind (Kubernetes IN Docker)

---

## Run Locally (Without Kubernetes)

```bash
npm install
node src/server.js
