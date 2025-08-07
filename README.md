# Social Score App

## Overview
The Social Score App is a web application that allows users to manage their social reputation through a rating system. Users can log in, rate other users, and view their own reputation statistics. Administrators can manage users and view overall statistics.

## Project Structure
The project is divided into two main parts: the backend and the frontend.

```
social-score-app
├── backend
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   ├── app.js
│   │   └── db.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── App.js
│   │   └── api.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend
The backend is built using Node.js and Express. It handles user authentication, user management, and data storage.

### Setup Instructions
1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the `backend` directory with the following variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   ```
4. Start the server:
   ```
   npm start
   ```

### API Endpoints
- **POST /api/login**: Authenticate a user.
- **POST /api/users**: Create a new user.
- **GET /api/users**: Fetch all users.

## Frontend
The frontend is built using React. It provides a user interface for users to log in, view their dashboard, and manage ratings.

### Setup Instructions
1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.