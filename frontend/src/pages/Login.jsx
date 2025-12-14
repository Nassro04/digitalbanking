import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, User, ArrowRight } from 'lucide-react';
import axios from 'axios';

const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (username === 'Admin' && password === 'Admin') {
            // Admin fallback
            const adminUser = { id: 0, name: 'Admin', email: 'admin@test.com' };
            onLogin(adminUser);
            navigate('/');
        } else {
            // Real login
            try {
                const response = await axios.post('/api/compte/users/login', {
                    username: username,
                    password: password
                });
                onLogin(response.data);
                navigate('/');
            } catch (err) {
                setError('Invalid credentials. Please try again.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-bg-dark flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary rounded-full opacity-20 blur-[100px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent rounded-full opacity-20 blur-[100px]"></div>

            <div className="glass-panel w-full max-w-md p-8 relative z-10 border-glass shadow-2xl">
                <div className="text-center mb-10">
                    <div className="w-16 h-16 mx-auto bg-gradient-to-tr from-primary to-accent rounded-2xl flex items-center justify-center mb-4 shadow-lg shadow-primary-glow">
                        <span className="text-3xl font-bold text-white">DB</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-text-secondary">Sign in to access your digital banking</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                        <div className="p-3 rounded-lg bg-danger/10 border border-danger text-danger text-sm text-center">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary ml-1">Username</label>
                        <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-bg-card border border-glass rounded-xl py-3 pl-10 pr-4 text-white placeholder-text-secondary focus:border-primary focus:outline-none transition-all"
                                placeholder="Enter your username"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-text-secondary ml-1">Password</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-bg-card border border-glass rounded-xl py-3 pl-10 pr-4 text-white placeholder-text-secondary focus:border-primary focus:outline-none transition-all"
                                placeholder="Enter your password"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full btn-primary py-3.5 rounded-xl flex items-center justify-center gap-2 group"
                    >
                        <span>Sign In</span>
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-text-secondary">
                    <p className="mb-2">Don't have an account? <Link to="/signup" className="text-primary hover:text-accent transition-colors font-medium">Sign Up</Link></p>
                    <p>Protected by enterprise-grade security</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
