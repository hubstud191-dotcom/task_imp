import React, { useState } from 'react';
import API from '../api/axios.js';

function Login() {
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await API.post("/users/login", form);
            localStorage.setItem("token", res.data.token);
            alert("Login Success");
        } catch (error) {
            alert(error.response?.data?.message || "Login failed. Please try again.");
        }
    };

    return (
        <div>

        
            
                
                <form onSubmit={handleSubmit}  className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            value={form.email}
                            id="email"
                            placeholder="Email address"
                            className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black hover:border-indigo-500 transition bg-purple-50"
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            type="password"
                            id="password"
                            placeholder="Password"
                            className="mt-1 block w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-black hover:border-indigo-500 transition bg-purple-50"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 hover:shadow-lg transition font-semibold"
                    >
                        LOGIN
                    </button>
                </form>
            </div>
        
    );
}

export default Login;
