import React from 'react';

import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import UserDashboard from './components/UserDashboard';
import CreateAdmin from './components/CreateAdmin';
import Profile from './components/Profile';
import './styles/global.css';

function App() {
    const currentUser = localStorage.getItem('username');
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={Login} />
                <Route path="/admin" component={AdminDashboard} />
                <Route path="/user" component={UserDashboard} />
                <Route path="/profile/:username" render={props => <Profile {...props} currentUser={currentUser} />} />
                <Route path="/create-admin" component={CreateAdmin} /> {/* Ruta temporal */}
            </Switch>
        </Router>
    );
}

export default App;