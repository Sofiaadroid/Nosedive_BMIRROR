
import React, { useState } from 'react';
import { loginUser } from '../api';
import { useHistory } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [userType, setUserType] = useState('regular');
    const [error, setError] = useState('');
    const history = useHistory();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const data = await loginUser(username, password, userType);
            if (data && data.user) {
                if (data.user.role === 'admin') {
                    history.push('/admin');
                } else {
                    history.push('/user');
                }
            } else {
                setError('Credenciales incorrectas. Intenta nuevamente.');
            }
        } catch (err) {
            setError('Credenciales incorrectas. Intenta nuevamente.');
        }
    };

    return (
        <div style={{ minHeight: '100vh', background: '#23408e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter, Segoe UI, system-ui, sans-serif' }}>
            <div style={{ background: '#fff', borderRadius: 40, boxShadow: '0 4px 32px #1a223a22', display: 'flex', maxWidth: 900, width: '95%', minHeight: 540, overflow: 'hidden' }}>
                {/* Left: Login form */}
                <div style={{ flex: 1, padding: '48px 36px', display: 'flex', flexDirection: 'column', justifyContent: 'center', minWidth: 340 }}>
                    <div style={{ textAlign: 'center', marginBottom: 32 }}>
                        <span style={{ fontSize: 38, display: 'block', fontWeight: 900, color: '#222', marginBottom: 8 }}>Welcome to Nosedive</span>
                        <span style={{ color: '#888', fontSize: 16 }}>Please enter your details.</span>
                    </div>
                    <form onSubmit={handleLogin} style={{ width: '100%', maxWidth: 340, margin: '0 auto' }}>
                        <div style={{ marginBottom: 18 }}>
                            <input
                                type="text"
                                id="username"
                                placeholder="Email or username"
                                style={{ width: '100%', padding: '14px 16px', borderRadius: 16, border: '1.5px solid #e0e6f3', background: '#f7f9fc', fontSize: 16, marginBottom: 8, outline: 'none', color: '#222', fontWeight: 500 }}
                                value={username}
                                onChange={e => setUsername(e.target.value)}
                                autoComplete="username"
                            />
                        </div>
                        <div style={{ marginBottom: 8 }}>
                            <input
                                type="password"
                                id="password"
                                placeholder="Password"
                                style={{ width: '100%', padding: '14px 16px', borderRadius: 16, border: '1.5px solid #e0e6f3', background: '#f7f9fc', fontSize: 16, marginBottom: 8, outline: 'none', color: '#222', fontWeight: 500 }}
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                autoComplete="current-password"
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 18, justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <input type="checkbox" id="remember" style={{ marginRight: 6 }} />
                                <label htmlFor="remember" style={{ color: '#444', fontSize: 14 }}>Remember for 30 days</label>
                            </div>
                            <a href="#" style={{ color: '#23408e', fontSize: 14, textDecoration: 'none', fontWeight: 500 }}>Forgot password?</a>
                        </div>
                        <button type="submit" style={{ width: '100%', background: '#23408e', color: '#fff', fontWeight: 700, fontSize: 18, border: 'none', borderRadius: 24, padding: '14px 0', marginBottom: 18, boxShadow: '0 2px 8px #23408e22', cursor: 'pointer', transition: 'opacity 0.2s' }}>Login</button>
                        {error && <div style={{ color: '#e74c3c', textAlign: 'center', fontWeight: 600, marginBottom: 10 }}>{error}</div>}
                    </form>
                    <div style={{ textAlign: 'center', margin: '18px 0 0 0', color: '#888', fontWeight: 500, fontSize: 15 }}>or</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: 18 }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', background: userType === 'regular' ? '#23408e' : '#f7f9fc', color: userType === 'regular' ? '#fff' : '#23408e', border: '1.5px solid #23408e', borderRadius: 18, padding: '8px 18px', fontWeight: 700, fontSize: 15, transition: 'all 0.2s' }}>
                            <input type="radio" name="user-type" value="regular" checked={userType === 'regular'} onChange={() => setUserType('regular')} style={{ marginRight: 6 }} /> User
                        </label>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer', background: userType === 'admin' ? '#23408e' : '#f7f9fc', color: userType === 'admin' ? '#fff' : '#23408e', border: '1.5px solid #23408e', borderRadius: 18, padding: '8px 18px', fontWeight: 700, fontSize: 15, transition: 'all 0.2s' }}>
                            <input type="radio" name="user-type" value="admin" checked={userType === 'admin'} onChange={() => setUserType('admin')} style={{ marginRight: 6 }} /> Admin
                        </label>
                    </div>
                </div>
                {/* Right: Image */}
                <div style={{ flex: 1, background: 'linear-gradient(135deg, #1a237e 0%, #23408e 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderTopRightRadius: 40, borderBottomRightRadius: 40, minWidth: 320 }}>
                    <div style={{ width: '90%', height: '80%', borderRadius: 36, overflow: 'hidden', boxShadow: '0 2px 24px #1a223a33' }}>
                        <img src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80" alt="login visual" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 36, filter: 'brightness(0.85) contrast(1.08) saturate(1.1)' }} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;