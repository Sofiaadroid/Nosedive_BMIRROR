# Social Score App - Backend

## Overview
The Social Score App is a web application that allows users to manage their social reputation through a scoring system. The backend is built using Node.js and Express, providing a RESTful API for user authentication, user management, and data storage.

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Database](#database)
- [Contributing](#contributing)
- [License](#license)

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/social-score-app.git
   ```
2. Navigate to the backend directory:
   ```
   cd social-score-app/backend
   ```
3. Install the dependencies:
   ```
   npm install
   ```
4. Create a `.env` file in the backend directory and configure your environment variables (e.g., database connection string).

## Usage
To start the backend server, run:
```
npm start
```
The server will run on `http://localhost:5000` by default.

## API Endpoints
### User Authentication
- **POST /api/login**: Authenticate a user and return a token.
- **POST /api/users**: Create a new user.

### User Management
- **GET /api/users**: Fetch all users (admin only).
- **GET /api/users/:username**: Fetch a specific user by username.

## Database
The backend uses MongoDB for data storage. Ensure that your MongoDB server is running and accessible. The connection details should be specified in the `.env` file.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any suggestions or improvements.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.