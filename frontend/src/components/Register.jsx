import React, { useState } from 'react';
import API from '../api/axios.js';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name || !email || !password) {
            setError('All fields are required.');
            return;
        }

        try {
            await API.post('/users/register', 
                JSON.stringify({ name, email, password }), 
                { headers: { 'Content-Type': 'application/json' } }
            );
            setSuccess('Registration successful!');
            setName('');
            setEmail('');
            setPassword('');
        } catch (err) {
            setError('Registration failed. Please try again.');
        }
    };

    return (
        <div className="register-container" style={{ maxWidth: '400px', margin: '0 auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
            <form className="flex flex-col" onSubmit={handleSubmit}>
                <input
                    className="input-field"
                    type="text"
                    placeholder="Your Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ marginBottom: '10px', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' }}
                />
                <input
                    className="input-field"
                    type="email"
                    placeholder="Your Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ marginBottom: '10px', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' }}
                />
                <input
                    className="input-field"
                    type="password"
                    placeholder="Create Strong Password"                
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ marginBottom: '20px', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px' }}
                />
                <button
                    className="submit-button"
                    type="submit"
                    style={{ padding: '10px', borderRadius: '4px', backgroundColor: '#007BFF', color: '#fff', fontSize: '16px', border: 'none', cursor: 'pointer' }}
                >
                    Register
                </button>
                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}
            </form>
        </div>
    );
};

export default Register;