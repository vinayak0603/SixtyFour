import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Header from '../catalogue/layout/Header';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, isLoggedIn, isLoading } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoading && isLoggedIn) {
            navigate('/dashboard');
        }
    }, [isLoggedIn, isLoading, navigate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (email === 'vinayakandhere4@gmail.com' && password === 'admin123') {
            login();
            setError('');
            navigate('/dashboard');
        } else {
            setError('Invalid email or password');
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header />
            
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#1a1d4d] rounded-full mb-4">
                            <div className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center">
                                <User className="text-white" size={24} />
                            </div>
                        </div>
                        <h1 className="text-2xl font-semibold text-gray-800">Sign in</h1>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <input
                                type="email"
                                placeholder="Email Address *"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
                                required
                            />
                        </div>
                        <div>
                            <input
                                type="password"
                                placeholder="Password *"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-base"
                                required
                            />
                        </div>
                        {error && (
                            <div className="text-red-600 text-sm text-center">{error}</div>
                        )}
                        <button
                            type="submit"
                            className="w-full bg-[#1a1d4d] text-white py-3.5 rounded-md font-semibold hover:bg-[#252861] transition-colors text-base cursor-pointer"
                        >
                            Sign In
                        </button>
                    </form>
                    <div className="mt-4 text-center text-sm">
                        <p>Email: vinayakandhere4@gmail.com</p>
                        <p>Pass: admin123</p>
                    </div>
                    <div className="mt-4 text-center text-sm">
                        <a href="#" className="text-blue-600 hover:underline mr-4">Forgot password?</a>
                        <a href="#" className="text-blue-600 hover:underline">Don't have an account? Sign Up</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;