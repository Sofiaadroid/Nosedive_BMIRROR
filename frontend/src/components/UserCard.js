import React from 'react';
import { useHistory } from 'react-router-dom';

const UserCard = ({ user, onRate }) => {
    const avg = user.ratings && user.ratings.length > 0 ? user.ratings.reduce((a, b) => a + b, 0) / user.ratings.length : 0;
    const borderColor = avg >= 4.5 ? 'var(--high-rating)' : avg >= 3 ? 'var(--medium-rating)' : 'var(--low-rating)';
    const history = useHistory();
    const currentUser = localStorage.getItem('username');

    const handleAvatarClick = () => {
        if (user.username === currentUser) {
            history.push(`/profile/${currentUser}`);
        } else {
            history.push(`/profile/${user.username}`);
        }
    };

    return (
        <div className="card" style={{ minWidth: 220, maxWidth: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `2px solid ${borderColor}`, boxShadow: '0 2px 12px 0 #1a223a33', margin: '0 2px' }}>
            <img
                src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                alt={`Avatar de ${user.username}`}
                style={{ borderRadius: '50%', border: '2px solid var(--primary-light)', width: 80, height: 80, objectFit: 'cover', marginBottom: 12, boxShadow: '0 2px 8px #1a223a33', cursor: 'pointer' }}
                onClick={handleAvatarClick}
                title="Ver perfil"
            />
            <div style={{ fontWeight: 600, fontSize: 17, color: '#fff', textAlign: 'center', marginBottom: 4 }}>{user.username}</div>
            <div style={{ fontSize: 13, marginBottom: 8, color: avg >= 4.5 ? 'var(--high-rating)' : avg >= 3 ? 'var(--medium-rating)' : 'var(--low-rating)' }}>{avg >= 4.5 ? 'Alta' : avg >= 3 ? 'Media' : 'Baja'} reputación</div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 8 }}>
                {[1, 2, 3, 4, 5].map(star => (
                    <i
                        key={star}
                        className={`fas fa-star`}
                        style={{ cursor: 'pointer', fontSize: 18, color: star <= Math.round(avg) ? 'var(--primary)' : '#5a6a8e', transform: star <= Math.round(avg) ? 'scale(1.1)' : 'none', transition: 'all 0.2s' }}
                        onClick={() => onRate(user.username, Number(star))}
                        title={`Calificar con ${star} estrellas`}
                    />
                ))}
            </div>
            <span style={{ padding: '2px 8px', borderRadius: 10, fontSize: 13, fontWeight: 700, color: avg >= 4.5 ? 'var(--high-rating)' : avg >= 3 ? 'var(--medium-rating)' : 'var(--low-rating)', background: 'rgba(0,0,0,0.5)' }}>{avg.toFixed(1)}★</span>
        </div>
    );
};

export default UserCard;