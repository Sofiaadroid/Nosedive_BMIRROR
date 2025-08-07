import React, { useState } from 'react';
import axios from 'axios';

const CreateAdmin = () => {
    const [msg, setMsg] = useState('');

    const handleCreate = async () => {
        try {
            await axios.post('http://localhost:3003/api/users/create', {
                username: 'admin',
                password: 'admin123',
                role: 'admin'
            });
            setMsg('Usuario admin creado correctamente.');
        } catch (err) {
            setMsg('Error: ' + (err.response?.data?.message || err.message));
        }
    };

    return (
        <div style={{ padding: 40 }}>
            <button className="btn-primary px-4 py-2 rounded" onClick={handleCreate}>
                Crear usuario admin
            </button>
            {msg && <div style={{ marginTop: 20 }}>{msg}</div>}
        </div>
    );
};

export default CreateAdmin;