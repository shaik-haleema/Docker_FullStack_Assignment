# Docker Full Stack Application

## Project Overview

This is a simple Full Stack To-Do Application built using **Node.js (Express)** for the frontend and **Python (Flask)** for the backend.

Users can enter a To-Do item name and description through a web form. The frontend sends the submitted data to the Flask backend, which processes the information and returns a response.

The application is containerized using Docker, and Docker Compose is used to run both services together.

## Technologies Used

- Node.js and Express – Frontend
- Python and Flask – Backend
- Docker – Containerization
- Docker Compose – Running multiple containers
- Git and GitHub – Version control and source code management
- Docker Hub – Storing Docker images

## Project Structure

```text
Docker_FullStack_Assignment/
│
├── frontend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── Dockerfile
│   └── .dockerignore
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .dockerignore
│
├── docker-compose.yml
└── .gitignore
```

## How to Run the Project

### Step 1: Clone the Repository

```bash
git clone git@github.com:shaik-haleema/Docker_FullStack_Assignment.git
```

### Step 2: Open the Project Folder

```bash
cd Docker_FullStack_Assignment
```

### Step 3: Build and Run Using Docker Compose

```bash
docker compose up --build
```

This command builds the frontend and backend Docker images and starts both containers.

### Step 4: Open the Application

Open your browser and visit:

**Frontend:** http://localhost:3000

**Backend:** http://localhost:5000

Enter a To-Do item name and description, then click Submit.

The frontend sends the data to the Flask backend and displays the response.

### Step 5: Stop the Containers

```bash
docker compose down
```

## Docker Hub Images

Both Docker images are published on Docker Hub:

- **Frontend:** https://hub.docker.com/r/haleemasadiya/todo-frontend
- **Backend:** https://hub.docker.com/r/haleemasadiya/todo-backend

To download the images manually:

```bash
docker pull haleemasadiya/todo-frontend:v1
docker pull haleemasadiya/todo-backend:v1
```

## What I Learned

- Creating a frontend using Node.js and Express.
- Developing a backend using Python Flask.
- Connecting frontend and backend services.
- Creating Dockerfiles for both applications.
- Building and running multiple containers using Docker Compose.
- Publishing Docker images to Docker Hub.
- Managing and pushing source code to GitHub.

## Author

**Haleema Shaik**