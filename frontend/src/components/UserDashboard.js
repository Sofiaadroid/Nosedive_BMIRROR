import React, { useEffect, useState } from 'react';
import { fetchUserData, fetchUsers, rateUser } from '../api';
import UserCard from './UserCard';
import { useHistory } from 'react-router-dom';
import axios from 'axios';

const UserDashboard = () => {
    const [user, setUser] = useState(null);
    const [usersToRate, setUsersToRate] = useState([]);
    const [publications, setPublications] = useState([]);
    const [pubImage, setPubImage] = useState('');
    const [pubDesc, setPubDesc] = useState('');
    const [pubMsg, setPubMsg] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [avatarMsg, setAvatarMsg] = useState('');
    const history = useHistory();

    useEffect(() => {
        const username = localStorage.getItem('username');
        if (username) {
            fetchUserData(username).then(u => {
                setUser(u);
                setAvatarUrl(u.avatar || '');
                // Fetch publications for this user
                fetch(`http://localhost:3003/api/users/${username}/publications`)
                    .then(res => res.json())
                    .then(data => setPublications(data.publications || []));
            });
            fetchUsers().then(users => {
                setUsersToRate(users.filter(u => u.username !== username && u.role === 'user'));
            });
        }
    }, []);
    // Handle publication upload
    const handlePubSubmit = async (e) => {
        e.preventDefault();
        if (!pubImage || !pubDesc) {
            setPubMsg('Agrega imagen y descripción');
            setTimeout(() => setPubMsg(''), 2000);
            return;
        }
        try {
            const username = user.username;
            const res = await fetch('http://localhost:3003/api/users/publication', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, image: pubImage, description: pubDesc })
            });
            const data = await res.json();
            if (res.ok) {
                setPublications(data.publications);
                setPubImage('');
                setPubDesc('');
                setPubMsg('¡Publicación subida!');
            } else {
                setPubMsg(data.message || 'Error al subir publicación');
            }
        } catch (err) {
            setPubMsg('Error de red');
        }
        setTimeout(() => setPubMsg(''), 2000);
    };

    const handleRate = async (username, rating) => {
        await rateUser(username, rating);
        const currentUsername = localStorage.getItem('username');
        fetchUserData(currentUsername).then(setUser);
        fetchUsers().then(users => {
            setUsersToRate(users.filter(u => u.username !== currentUsername && u.role === 'user'));
        });
    };

    const handleLogout = () => {
        localStorage.removeItem('username');
        history.push('/');
    };

    const handleAvatarChange = (e) => {
        setAvatarUrl(e.target.value);
    };

    const handleAvatarSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:3003/api/users/avatar`, {
                username: user.username,
                avatar: avatarUrl
            });
            setAvatarMsg('Foto de perfil actualizada');
            fetchUserData(user.username).then(setUser);
        } catch (err) {
            setAvatarMsg('Error al actualizar la foto');
        }
        setTimeout(() => setAvatarMsg(''), 2000);
    };

    if (!user) return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg, var(--bg-main) 0%, var(--primary-dark) 100%)' }}>
            <div style={{ fontSize: 24, color: 'var(--primary-light)', fontWeight: 700, letterSpacing: 1 }}>Cargando...</div>
        </div>
    );

    const avg = user.ratings && user.ratings.length > 0 ? user.ratings.reduce((a, b) => a + b, 0) / user.ratings.length : 0;
    const ratingCategory = avg >= 4.5 ? 'Alta' : avg >= 3 ? 'Media' : 'Baja';
    const ratingColor = avg >= 4.5 ? 'text-[var(--high-rating)]' : avg >= 3 ? 'text-[var(--medium-rating)]' : 'text-[var(--low-rating)]';

    return (
        <div className="admin-panel" style={{ flexDirection: 'column', maxWidth: 1100, margin: '0 auto', padding: '40px 0', background: 'linear-gradient(135deg, var(--bg-main) 0%, var(--primary-dark) 100%)' }}>
            {/* Perfil y logout */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                    <div style={{ position: 'relative' }}>
                        <img
                            src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                            alt={`Avatar de ${user.username}`}
                            style={{ borderRadius: '50%', border: '4px solid var(--primary-light)', boxShadow: '0 2px 16px 0 #1a223a33', width: 110, height: 110, objectFit: 'cover' }}
                        />
                        <span style={{ position: 'absolute', bottom: 0, right: 0, padding: '8px 18px', fontSize: 18, borderRadius: 20, fontWeight: 700, boxShadow: '0 2px 8px #1a223a33', color: 'var(--primary)', background: 'var(--bg-card-light)', border: '2px solid #fff' }}>{avg.toFixed(1)}★</span>
                    </div>
                    <div>
                        <h1 style={{ fontSize: 38, fontWeight: 900, color: 'var(--primary)', marginBottom: 6, letterSpacing: 1 }}>{user.username}</h1>
                        <p style={{ fontSize: 20, color: 'var(--text-muted)', fontWeight: 500 }}>Reputación: <span style={{ color: avg >= 4.5 ? 'var(--high-rating)' : avg >= 3 ? 'var(--medium-rating)' : 'var(--low-rating)', fontWeight: 700 }}>{ratingCategory}</span></p>
                    </div>
                </div>
                <button className="btn-primary" style={{ padding: '0.8em 2.5em', fontSize: 18, borderRadius: 10, fontWeight: 700 }} onClick={handleLogout}>
                    <i className="fas fa-sign-out-alt" style={{ marginRight: 8 }}></i>Cerrar sesión
                </button>
            </div>

            {/* Formulario para cambiar foto de perfil */}
            <form onSubmit={handleAvatarSubmit} style={{ marginBottom: 36, display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 18, background: 'var(--bg-card-light)', borderRadius: 14, boxShadow: '0 2px 12px 0 #1a223a33', padding: 24, border: '1.5px solid var(--border)' }}>
                <input
                    type="text"
                    value={avatarUrl}
                    onChange={handleAvatarChange}
                    placeholder="URL de tu nueva foto de perfil"
                    className="input"
                    style={{ flex: 1, minWidth: 0 }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.8em 2em', fontWeight: 700, fontSize: 16, borderRadius: 10 }}>Actualizar foto</button>
                {avatarMsg && <span style={{ marginLeft: 16, color: 'var(--high-rating)', fontWeight: 600 }}>{avatarMsg}</span>}
            </form>

            {/* Progreso del usuario */}
            <div className="card" style={{ marginBottom: 36 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 28, color: 'var(--primary)' }}><i className="fas fa-trophy" style={{ color: '#f6e05e', marginRight: 10 }}></i> Tu Progreso</h2>
                <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 40 }}>
                    <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                            <span style={{ fontSize: 18, color: 'var(--primary)', fontWeight: 700 }}>Reputación Social</span>
                            <span style={{ fontSize: 18, color: 'var(--primary-light)', fontWeight: 700 }}>{avg.toFixed(1)}</span>
                        </div>
                        <div style={{ width: '100%', background: 'var(--bg-card-light)', borderRadius: 10, height: 24, boxShadow: 'inset 0 2px 8px #1a223a33' }}>
                            <div style={{ background: 'linear-gradient(90deg, var(--high-rating), var(--primary))', height: 24, borderRadius: 10, width: `${(avg / 5) * 100}%`, transition: 'width 0.7s' }}></div>
                        </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: 32, fontWeight: 800, color: 'var(--primary-light)', textShadow: '0 2px 8px #1a223a33' }} id="global-rank">#{Math.floor(Math.random() * 100) + 1}</div>
                        <div style={{ fontSize: 16, color: 'var(--text-muted)' }}>Ranking Global</div>
                    </div>
                </div>
            </div>

            {/* Calificar usuarios - horizontal scrollable list */}
            <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 18, color: 'var(--primary)' }}><i className="fas fa-users" style={{ color: 'var(--primary-light)', marginRight: 10 }}></i> Calificar Usuarios</h2>
            <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: 10, marginBottom: 32 }}>
                <div style={{ display: 'inline-flex', gap: 24 }}>
                    {usersToRate.map(u => (
                        <div key={u.username} style={{ display: 'inline-block' }}>
                            <UserCard user={u} onRate={handleRate} />
                        </div>
                    ))}
                </div>
            </div>
            {/* Publicaciones del usuario */}
            <div className="card" style={{ marginTop: 40, marginBottom: 40 }}>
                <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 18, color: 'var(--primary)' }}><i className="fas fa-image" style={{ color: 'var(--primary-light)', marginRight: 10 }}></i> Tus Publicaciones</h2>
                <form onSubmit={handlePubSubmit} style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 18 }}>
                    <input
                        type="text"
                        value={pubImage}
                        onChange={e => setPubImage(e.target.value)}
                        placeholder="URL de imagen"
                        className="input"
                        style={{ flex: 2, minWidth: 0 }}
                    />
                    <input
                        type="text"
                        value={pubDesc}
                        onChange={e => setPubDesc(e.target.value)}
                        placeholder="Descripción breve"
                        className="input"
                        style={{ flex: 3, minWidth: 0 }}
                    />
                    <button type="submit" className="btn-primary" style={{ padding: '0.7em 1.5em', fontWeight: 700, fontSize: 15, borderRadius: 10 }}>Publicar</button>
                    {pubMsg && <span style={{ marginLeft: 10, color: 'var(--high-rating)', fontWeight: 600 }}>{pubMsg}</span>}
                </form>
                {publications && publications.length > 0 ? (
                    <div style={{ overflowX: 'auto', whiteSpace: 'nowrap', paddingBottom: 10 }}>
                        <div style={{ display: 'inline-flex', gap: 18 }}>
                            {publications.slice().reverse().map((pub, idx) => (
                                <div key={idx} style={{ display: 'inline-block', background: 'var(--bg-card-light)', borderRadius: 12, boxShadow: '0 2px 8px #1a223a33', minWidth: 220, maxWidth: 260, padding: 12, textAlign: 'center' }}>
                                    <img src={pub.image} alt="Publicación" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />
                                    <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{pub.description}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{new Date(pub.createdAt).toLocaleString()}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div style={{ color: 'var(--text-muted)', fontSize: 15 }}>Aún no tienes publicaciones.</div>
                )}
            </div>

            {/* Beneficios por reputación */}
            <div className="card" style={{ marginTop: 60 }}>
                <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 28, color: 'var(--primary)' }}><i className="fas fa-gift" style={{ color: '#f6a5d8', marginRight: 10 }}></i> Beneficios por Reputación</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 32 }}>
                    <div className="card status-high" style={{ padding: 28, borderLeft: '4px solid var(--high-rating)', background: 'linear-gradient(90deg, var(--bg-card) 0%, #4fd1c5 100%)', textAlign: 'center' }}>
                        <h3 style={{ fontWeight: 700, color: 'var(--high-rating)', marginBottom: 12, fontSize: 20 }}>Alta Reputación (4.5+)</h3>
                        <ul style={{ fontSize: 16, color: '#fff', listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>✓ Prioridad en reservas</li>
                            <li>✓ Acceso a eventos exclusivos</li>
                            <li>✓ Descuentos especiales</li>
                        </ul>
                    </div>
                    <div className="card status-medium" style={{ padding: 28, borderLeft: '4px solid var(--medium-rating)', background: 'linear-gradient(90deg, var(--bg-card) 0%, #f6e05e 100%)', textAlign: 'center' }}>
                        <h3 style={{ fontWeight: 700, color: 'var(--medium-rating)', marginBottom: 12, fontSize: 20 }}>Media Reputación (3-4.4)</h3>
                        <ul style={{ fontSize: 16, color: '#fff', listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>✓ Acceso estándar</li>
                            <li>✓ Some can do anything</li>
                        </ul>
                    </div>
                    <div className="card status-low" style={{ padding: 28, borderLeft: '4px solid var(--low-rating)', background: 'linear-gradient(90deg, var(--bg-card) 0%, #f56565 100%)', textAlign: 'center' }}>
                        <h3 style={{ fontWeight: 700, color: 'var(--low-rating)', marginBottom: 12, fontSize: 20 }}>Baja Reputación (&lt;3)</h3>
                        <ul style={{ fontSize: 16, color: 'var(--text-muted)', listStyle: 'none', padding: 0, margin: 0 }}>
                            <li>✗ Sin beneficios</li>
                            <li>✗ Prioridad baja</li>
                            <li>✗ Acceso limitado</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;