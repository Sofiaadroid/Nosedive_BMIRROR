import axios from 'axios';

const API_URL = 'http://localhost:3003/api/users';

// Function to handle user login
export const loginUser = async (username, password, userType) => {
    const response = await axios.post(`${API_URL}/login`, { username, password, userType });
    if (response.data && response.data.user) {
        localStorage.setItem('username', response.data.user.username);
    }
    return response.data;
};

// Function to create a new user
export const createUser = async (username, password, role, avatar) => {
    const response = await axios.post(`${API_URL}/create`, { username, password, role, avatar });
    return response.data;
};

// Function to fetch all users
export const fetchUsers = async () => {
    const response = await axios.get(`${API_URL}/all`);
    return response.data;
};

// Function to fetch user data
export const fetchUserData = async (username) => {
    const response = await axios.get(`${API_URL}/${username}`);
    return response.data;
};

// Function to rate a user
export const rateUser = async (username, rating) => {
    const response = await axios.post(`${API_URL}/rate`, { username, rating });
    return response.data;
};