# Pomodoro Timer App - MERN Stack

A beginner-friendly Pomodoro Timer built with the MERN stack (MongoDB, Express.js, React.js, Node.js). 

This project features:
- 25-minute work sessions and 5-minute break sessions
- Start, pause, and reset functionality
- Visual indicators for the current session type
- Saves completed sessions to a local MongoDB database

## Prerequisites

Before you start, make sure you have the following installed on your computer:
1. **Node.js**: [Download here](https://nodejs.org/) (This also installs `npm`)
2. **MongoDB Community Server**: [Download here](https://www.mongodb.com/try/download/community) (Make sure it's running locally on port 27017)

---

## 1. Project Setup & Installation

This project is divided into two folders: `backend` and `frontend`. You will need two separate terminal windows to run both.

### Backend Setup
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the necessary packages (`express`, `mongoose`, `cors`, `dotenv`):
   ```bash
   npm install
   ```
   *(Note: The `package.json` file already has these listed, so running `npm install` will install them all automatically).*

### Frontend Setup
1. Open a second terminal window and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the required React and Vite dependencies, as well as `axios`:
   ```bash
   npm install
   ```

---

## 2. MongoDB Setup

The application is configured to connect to your local MongoDB server.
The connection string used in `backend/server.js` is:
`mongodb://127.0.0.1:27017/pomodoro`

* When the backend server starts, it will automatically connect to MongoDB and create a database named `pomodoro`.
* Every time a timer hits `00:00`, a new document will be saved into the `sessions` collection.

---

## 3. Running the Project Locally

### Start the Backend
In your first terminal (inside the `backend` folder), run:
```bash
npm start
```
You should see:
> Backend server is running on http://localhost:5000
> Connected to MongoDB successfully!

### Start the Frontend
In your second terminal (inside the `frontend` folder), run:
```bash
npm run dev
```
You will see a local URL (e.g., `http://localhost:5173/`). Click on it or open it in your web browser to view the app!

---

## 4. Understanding the Code (For Viva)

### Backend (`backend/server.js` & `backend/models/Session.js`)
- **Express**: We use Express to create a web server.
- **Mongoose**: We use Mongoose to define a `Schema` (the structure of our data) and communicate with MongoDB.
- **Routes**:
  - `POST /api/sessions`: Receives data (`sessionType` and `duration`) from the React frontend and saves it to the database.
  - `GET /api/sessions`: Fetches all saved sessions from the database and sends them back to the frontend to display in the "Recent Sessions" list.

### Frontend (`frontend/src/App.jsx`)
- **`useState` Hook**: Used to keep track of the remaining time, whether the timer is currently running, and if it's a Work or Break session.
- **`useEffect` Hook**: 
  - One `useEffect` is used to fetch the session history when the app first loads.
  - Another `useEffect` handles the timer countdown using `setInterval`. It runs every second and subtracts 1 from the `timeLeft`.
- **Axios**: Used to make HTTP requests (`GET` and `POST`) to our Express backend.
