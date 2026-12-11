Event Management Platform – Frontend

A responsive React-based frontend for the Event Management & Registration Platform.

Tech Stack

- React
- Vite
- JavaScript
- Axios
- React Router DOM
- CSS

Features

- Organization Registration
- Organization Login
- Dashboard
- Create and Manage Events
- Publish and Delete Events
- View Participants
- Search Participants
- JWT Authentication

Prerequisites

- Node.js
- npm
- Backend application running on port 8080

Installation

Clone the repository:

git clone https://github.com/devsavej/event-management-platform.git

Navigate to the frontend directory:

cd event-management-platform/frontend

Install dependencies:

npm install

Start the development server:

npm run dev

Open: http://localhost:5173

Production Build

npm run build

The production files are generated in the "dist" directory.

Backend Connection

The frontend connects to the Spring Boot backend at:

"http://localhost:8080/api"

Make sure the backend and MySQL database are running before using the application.

Author

Savej