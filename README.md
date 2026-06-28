# MERN Stack Project

This is a boilerplate project set up with the MERN (MongoDB, Express.js, React, Node.js) stack. It includes a React client scaffolded with Vite and an Express.js server.

## Project Structure

The project is divided into two main directories:

-   `/client`: Contains the React frontend application.
-   `/server`: Contains the Node.js and Express.js backend application.

## Technologies Used

### Backend

-   **Node.js**: JavaScript runtime environment.
-   **Express.js**: Web framework for Node.js.
-   **MongoDB**: NoSQL database.
-   **Mongoose**: Object Data Modeling (ODM) library for MongoDB.
-   **JSON Web Tokens (JWT)**: For user authentication.
-   **bcryptjs**: For password hashing.
-   **dotenv**: For managing environment variables.
-   **cors**: For enabling Cross-Origin Resource Sharing.
-   **nodemon**: For automatically restarting the server during development.

### Frontend

-   **React**: JavaScript library for building user interfaces.
-   **Vite**: Next-generation frontend tooling for fast development.
-   **Axios**: Promise-based HTTP client for the browser and Node.js.
-   **Tailwind CSS**: A utility-first CSS framework.
-   **Bootstrap**: CSS framework for responsive, mobile-first front-end web development.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

-   Node.js (which includes npm)
-   MongoDB

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd TaskCravita
```

### 2. Backend Setup

Navigate to the server directory and install the dependencies.

```bash
cd server
npm install
```

Create a `.env` file in the `/server` directory and add the following environment variables. Replace the placeholder values with your actual data.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

To run the backend server in development mode (with auto-reload):

```bash
npm run server
```

The server will start on the port specified in your `server.js` file.

### 3. Frontend Setup

Open a new terminal, navigate to the client directory, and install the dependencies.

```bash
cd client
npm install
```

To run the frontend development server:

```bash
npm run dev
```

The React application will be available at `http://localhost:5173` (or another port if 5173 is busy).