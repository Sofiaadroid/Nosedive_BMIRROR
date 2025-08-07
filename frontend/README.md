# Social Score App - Frontend

## Overview
The Social Score App is a web application that allows users to manage their social reputation through a rating system. Users can log in, view their dashboard, rate other users, and administrators can manage user accounts and view statistics.

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm (Node Package Manager)

### Installation

1. Clone the repository:
   ```
   git clone https://github.com/yourusername/social-score-app.git
   ```

2. Navigate to the frontend directory:
   ```
   cd social-score-app/frontend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

### Running the Application

To start the frontend application, run the following command in the frontend directory:
```
npm start
```
This will start the development server and open the application in your default web browser.

### Folder Structure
- **public/**: Contains the static files, including the main HTML file.
- **src/**: Contains the React components and application logic.
  - **components/**: Contains individual React components for different parts of the application.
  - **App.js**: The main component that sets up routing.
  - **api.js**: Contains functions for making API calls to the backend.

### Components
- **Login.js**: Handles user authentication.
- **AdminDashboard.js**: Displays admin functionalities such as user management.
- **UserDashboard.js**: Displays user-specific information and rating options.
- **UserCard.js**: Represents an individual user card for rating.

### API Integration
The frontend communicates with the backend through API calls defined in `api.js`. Ensure that the backend server is running to interact with the API.

### Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements or features.

### License
This project is licensed under the MIT License. See the LICENSE file for details.