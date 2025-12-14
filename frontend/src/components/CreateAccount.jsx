import React, { useState } from 'react';
import axios from 'axios';
import { X, Check } from 'lucide-react';

const CreateAccount = ({ user, onAccountCreated, onCancel }) => {
    const [name, setName] = useState('');
    const [balance, setBalance] = useState('');
    const [type, setType] = useState('COURANT');
    const [etat, setEtat] = useState('ACTIVE');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/compte/comptes', {
                name: name,
                userId: user?.id,
                solde: parseFloat(balance),
                dateCreation: new Date(),
                type: type,
                etat: etat
            });
            setLoading(false);
            onAccountCreated();
        } catch (err) {
            console.error("Error creating account:", err);
            setLoading(false);
            alert("Failed to create account.");
        }
    };

    return (
        <div className="glass-panel p-6 border-[var(--primary-glow)] shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
                onClick={onCancel}
                className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-white transition-colors"
            >
                <X size={24} />
            </button>

            <h2 className="text-2xl font-bold text-white mb-6">Create New Account</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Account Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                        placeholder="e.g. My Savings"
                        required
                    />
                </div>

                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Initial Balance</label>
                    <input
                        type="number"
                        value={balance}
                        onChange={(e) => setBalance(e.target.value)}
                        className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                        placeholder="0.00"
                        required
                    />
                </div>

                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Account Type</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                    >
                        <option value="COURANT">Current Account (Courant)</option>
                        <option value="EPARGNE">Savings Account (Epargne)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Initial State</label>
                    <select
                        value={etat}
                        onChange={(e) => setEtat(e.target.value)}
                        className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                    >
                        <option value="ACTIVE">Active</option>
                        <option value="SUSPENDED">Suspended</option>
                        <option value="BLOCKED">Blocked</option>
                    </select>
                </div>

                <div className="pt-4 flex gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="flex-1 btn-secondary"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 btn-primary flex items-center justify-center gap-2"
                    >
                        {loading ? 'Creating...' : (
                            <>
                                <Check size={18} />
                                Create Account
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateAccount;
