import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const Profile = ({ currentUser }) => {
    const { username } = useParams();
    const [user, setUser] = useState(null);
    const [publications, setPublications] = useState([]);
    const [likeMsg, setLikeMsg] = useState('');
    const [followMsg, setFollowMsg] = useState('');
    const [isFollowing, setIsFollowing] = useState(false);
    const isOwnProfile = currentUser === username;

    const fetchProfileData = () => {
        fetch(`http://localhost:3003/api/users/${username}`)
            .then(res => res.json())
            .then(u => {
                setUser(u);
                if (u && u.followers && currentUser) {
                    setIsFollowing(u.followers.includes(currentUser));
                }
            });
        fetch(`http://localhost:3003/api/users/${username}/publications`)
            .then(res => res.json())
            .then(data => setPublications(data.publications || []));
    };

    useEffect(() => {
        fetchProfileData();
    }, [username, currentUser]);
    // Calificar publicación con estrellas
    const handleRatePublication = async (pubIdx, rating) => {
        // Prevenir doble calificación desde el frontend
        const pub = publications[publications.length - 1 - pubIdx];
        if (pub && pub.ratings && pub.ratings.some(r => r.by === currentUser)) {
            setLikeMsg('Ya calificaste esta publicación.');
            setTimeout(() => setLikeMsg(''), 1500);
            return;
        }
        try {
            const res = await fetch('http://localhost:3003/api/users/rate-publication', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, pubIndex: pubIdx, rating, rater: currentUser })
            });
            const data = await res.json();
            if (res.ok) {
                setLikeMsg('¡Calificación registrada!');
                fetchProfileData();
            } else {
                setLikeMsg(data.message || 'Error al calificar');
            }
        } catch {
            setLikeMsg('Error de red');
        }
        setTimeout(() => setLikeMsg(''), 1500);
    };

    const handleFollow = async () => {
        try {
            const res = await fetch('http://localhost:3003/api/users/follow', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ follower: currentUser, followee: username })
            });
            const data = await res.json();
            if (res.ok) {
                setIsFollowing(true);
                setFollowMsg('Ahora sigues a este usuario');
                setUser(prev => ({ ...prev, followers: [...(prev.followers || []), currentUser] }));
            } else {
                setFollowMsg(data.message || 'Error al seguir');
            }
        } catch {
            setFollowMsg('Error de red');
        }
        setTimeout(() => setFollowMsg(''), 1500);
    };

    const handleUnfollow = async () => {
        try {
            const res = await fetch('http://localhost:3003/api/users/unfollow', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ follower: currentUser, followee: username })
            });
            const data = await res.json();
            if (res.ok) {
                setIsFollowing(false);
                setFollowMsg('Has dejado de seguir a este usuario');
                setUser(prev => ({ ...prev, followers: (prev.followers || []).filter(f => f !== currentUser) }));
            } else {
                setFollowMsg(data.message || 'Error al dejar de seguir');
            }
        } catch {
            setFollowMsg('Error de red');
        }
        setTimeout(() => setFollowMsg(''), 1500);
    };

    // Likes: store in localStorage for demo (should be in DB in real app)
    const handleLike = idx => {
        const key = `like_${username}_${idx}`;
        if (localStorage.getItem(key)) {
            setLikeMsg('Ya diste like a esta publicación');
            setTimeout(() => setLikeMsg(''), 1500);
            return;
        }
        localStorage.setItem(key, '1');
        setLikeMsg('¡Like registrado!');
        setTimeout(() => setLikeMsg(''), 1500);
    };

    if (!user) return <div style={{ color: 'var(--primary)', fontWeight: 700, padding: 40 }}>Cargando perfil...</div>;

    return (
        <div className="profile-container dashboard-main" style={{ background: 'linear-gradient(135deg, var(--bg-main) 0%, var(--primary-dark) 100%)', minHeight: '100vh', padding: '40px 0' }}>
            <div className="card panel" style={{ maxWidth: 700, margin: '0 auto', width: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 32 }}>
                    <img
                        src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`}
                        alt={`Avatar de ${user.username}`}
                        style={{ borderRadius: '50%', border: '3px solid var(--primary-light)', width: 90, height: 90, objectFit: 'cover', boxShadow: '0 2px 8px #1a223a33' }}
                    />
                    <div>
                        <h1 className="main-title" style={{ fontSize: 32, fontWeight: 900, color: 'var(--primary)', marginBottom: 6 }}>{user.username}</h1>
                        <div style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{isOwnProfile ? 'Tu perfil' : 'Perfil público'}</div>
                        <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 15, marginTop: 6 }}>
                            Seguidores: {user.followers ? user.followers.length : 0}
                        </div>
                        {!isOwnProfile && currentUser && (
                            <button
                                className="btn-primary"
                                style={{ padding: '0.4em 1.2em', fontWeight: 700, fontSize: 14, borderRadius: 8, marginTop: 8 }}
                                onClick={isFollowing ? handleUnfollow : handleFollow}
                            >
                                {isFollowing ? 'Dejar de seguir' : 'Seguir'}
                            </button>
                        )}
                        {followMsg && <div style={{ color: 'var(--high-rating)', fontWeight: 600, marginTop: 6 }}>{followMsg}</div>}
                    </div>
                </div>
                <h2 className="section-title" style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)', marginBottom: 18 }}>Publicaciones</h2>
                {publications.length === 0 ? (
                    <div style={{ color: 'var(--text-muted)', fontSize: 15 }}>No hay publicaciones.</div>
                ) : (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
                        {publications.slice().reverse().map((pub, idx) => {
                            const avgRating = pub.ratings && pub.ratings.length > 0 ? (pub.ratings.reduce((a, b) => a + (b.value || b), 0) / pub.ratings.length).toFixed(1) : '0.0';
                            const alreadyRated = pub.ratings && pub.ratings.some(r => r.by === currentUser);
                            return (
                                <div key={idx} className="publication-card" style={{ background: 'var(--bg-card-light)', borderRadius: 12, boxShadow: '0 2px 8px #1a223a33', minWidth: 220, maxWidth: 260, padding: 12, textAlign: 'center', position: 'relative' }}>
                                    <img src={pub.image} alt="Publicación" style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />
                                    <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{pub.description}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: 12, marginBottom: 8 }}>{new Date(pub.createdAt).toLocaleString()}</div>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginBottom: 6 }}>
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <i
                                                key={star}
                                                className="fas fa-star"
                                                style={{ cursor: isOwnProfile || alreadyRated ? 'default' : 'pointer', fontSize: 18, color: star <= Math.round(avgRating) ? 'var(--primary)' : '#5a6a8e', transform: star <= Math.round(avgRating) ? 'scale(1.1)' : 'none', transition: 'all 0.2s' }}
                                                onClick={() => !isOwnProfile && !alreadyRated && handleRatePublication(publications.length - 1 - idx, star)}
                                                title={isOwnProfile ? '' : alreadyRated ? 'Ya calificaste' : `Calificar con ${star} estrellas`}
                                            />
                                        ))}
                                        <span style={{ marginLeft: 6, color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>{avgRating}★</span>
                                    </div>
                                    {alreadyRated && !isOwnProfile && <div style={{ color: 'var(--high-rating)', fontSize: 13, fontWeight: 600 }}>Ya calificaste</div>}
                                </div>
                            );
                        })}
                    </div>
                )}
                {likeMsg && <div style={{ marginTop: 18, color: 'var(--high-rating)', fontWeight: 600 }}>{likeMsg}</div>}
            </div>
        </div>
    );
};

export default Profile;
