import React, { useState } from 'react';
import Login from '../components/Login.jsx';
import Register from '../components/Register.jsx';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-300 to-white-200">
            <div className="bg-white shadow-2xl rounded-2xl p-8 w-96">
                <h2 className="text-2xl font-bold text-center mb-4">
                    {isLogin ? "Login" : "Register"}
                </h2>
                <div className="mb-4">
                    {isLogin ? <Login /> : <Register />}
                </div>
                <p className="text-center mt-4 text-sm">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <span
                        className="text-blue-500 hover:underline cursor-pointer"
                        onClick={() => setIsLogin(!isLogin)}
                    >
                        {isLogin ? "Register" : "Login"}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default AuthPage;