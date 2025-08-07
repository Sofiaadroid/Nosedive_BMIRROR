
import React, { useEffect, useState } from 'react';
import { createUser, fetchUsers } from '../api';
import UserCard from './UserCard';
import { useHistory } from 'react-router-dom';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({ username: '', password: '', role: 'user', avatar: '' });
    const [message, setMessage] = useState('');
    const [stats, setStats] = useState({ high: 0, medium: 0, low: 0 });
    const history = useHistory();

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const fetchedUsers = await fetchUsers();
        setUsers(fetchedUsers);
        let high = 0, medium = 0, low = 0;
        fetchedUsers.forEach(u => {
            const avg = u.ratings && u.ratings.length > 0 ? u.ratings.reduce((a, b) => a + b, 0) / u.ratings.length : 0;
            if (avg >= 4.5) high++;
            else if (avg >= 3) medium++;
            else low++;
        });
        setStats({ high, medium, low });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewUser({ ...newUser, [name]: value });
    };

    const handleCreateUser = async () => {
        if (!newUser.username || !newUser.password) {
            setMessage('Por favor completa todos los campos');
            return;
        }
        try {
            await createUser(newUser.username, newUser.password, newUser.role, newUser.avatar);
            setMessage('Usuario creado exitosamente');
            setNewUser({ username: '', password: '', role: 'user', avatar: '' });
            loadUsers();
        } catch (err) {
            setMessage('El usuario ya existe');
        }
        setTimeout(() => setMessage(''), 3000);
    };

    const handleLogout = () => {
        localStorage.removeItem('username');
        history.push('/');
    };

    return (
        <div className="admin-panel">
            {/* Panel de creación de usuario */}
            <div className="card" style={{ minWidth: 340, maxWidth: 500, flex: 1 }}>
                <h2 style={{ marginBottom: '1.5em' }}><i className="fas fa-user-plus" style={{ color: 'var(--primary-light)', marginRight: 8 }}></i> Crear Nuevo Usuario</h2>
                <div style={{ marginBottom: '1em' }}>
                    <label htmlFor="new-username" className="form-label">Nombre de Usuario</label>
                    <input
                        type="text"
                        id="new-username"
                        name="username"
                        placeholder="nombre.usuario"
                        className="input"
                        value={newUser.username}
                        onChange={handleInputChange}
                    />
                </div>
                <div style={{ marginBottom: '1em' }}>
                    <label htmlFor="user-role" className="form-label">Tipo de Usuario</label>
                    <select
                        id="user-role"
                        name="role"
                        className="input"
                        value={newUser.role}
                        onChange={handleInputChange}
                    >
                        <option value="user">Usuario Regular</option>
                        <option value="admin">Administrador</option>
                    </select>
                </div>
                <div style={{ marginBottom: '1em' }}>
                    <label htmlFor="avatar" className="form-label">URL de Foto de Perfil</label>
                    <input
                        type="text"
                        id="avatar"
                        name="avatar"
                        placeholder="https://..."
                        className="input"
                        value={newUser.avatar}
                        onChange={handleInputChange}
                    />
                </div>
                <button className="btn-primary" style={{ width: '100%', padding: '0.9em 0', fontWeight: 700, fontSize: '1.1em', borderRadius: 10 }} onClick={handleCreateUser}>
                    Crear Usuario
                </button>
                {message && <div style={{ marginTop: 18, textAlign: 'center', color: 'var(--high-rating)', fontWeight: 600 }}>{message}</div>}
            </div>
            {/* Panel de estadísticas y lista de usuarios */}
            <div className="card" style={{ minWidth: 340, maxWidth: 500, flex: 1 }}>
                <div className="stats">
                    <div className="stat">
                        <div className="stat-value" style={{ color: 'var(--high-rating)' }}>{stats.high}</div>
                        <div className="stat-label">Alta Reputación</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value" style={{ color: 'var(--medium-rating)' }}>{stats.medium}</div>
                        <div className="stat-label">Media Reputación</div>
                    </div>
                    <div className="stat">
                        <div className="stat-value" style={{ color: 'var(--low-rating)' }}>{stats.low}</div>
                        <div className="stat-label">Baja Reputación</div>
                    </div>
                </div>
                <h3 style={{ fontWeight: 700, marginBottom: 12, color: 'var(--primary)' }}><i className="fas fa-users" style={{ color: 'var(--primary-light)', marginRight: 8 }}></i> Lista de Usuarios</h3>
                <div style={{ maxHeight: 320, overflowY: 'auto', paddingRight: 6 }}>
                    {users.filter(u => u.role === 'user').map(user => (
                        <UserCard key={user.username} user={user} onRate={() => {}} />
                    ))}
                </div>
                <button className="btn-primary" style={{ marginTop: 24, width: '100%', padding: '0.8em 0', fontWeight: 700, fontSize: '1em', borderRadius: 10 }} onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt" style={{ marginRight: 8 }}></i>Cerrar sesión
                </button>
            </div>
        </div>
    );
};

export default AdminDashboard;