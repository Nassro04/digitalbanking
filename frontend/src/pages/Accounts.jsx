import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Plus, Trash2, CreditCard, Search } from 'lucide-react';
import CreateAccount from '../components/CreateAccount'; // We'll need to refactor this too or wrap it

const Accounts = () => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const navigate = useNavigate();

    const fetchAccounts = async () => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            let url = '/api/compte/comptes';

            if (user && user.id) {
                // Use the search endpoint we created
                url = `/api/compte/comptes/search/findByUserId?userId=${user.id}`;
            }

            const response = await axios.get(url);
            if (response.data._embedded && response.data._embedded.comptes) {
                setAccounts(response.data._embedded.comptes);
            } else {
                setAccounts([]);
            }
            setLoading(false);
        } catch (err) {
            console.error("Error fetching accounts:", err);
            setLoading(false);
        }
    };

    const handleDelete = async (e, account) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this account?')) {
            try {
                const id = getAccountId(account);
                await axios.delete(`/api/compte/comptes/${id}`);
                fetchAccounts();
            } catch (err) {
                console.error("Error deleting account:", err);
                alert("Failed to delete account.");
            }
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    const getAccountId = (account) => {
        const href = account._links.self.href;
        return href.substring(href.lastIndexOf('/') + 1);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold text-white">Accounts</h2>
                    <p className="text-[var(--text-secondary)]">Manage your banking accounts</p>
                </div>
                <button
                    onClick={() => setShowCreateModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} />
                    New Account
                </button>
            </div>

            {/* Search/Filter Bar (Visual only for now) */}
            <div className="glass-panel p-4 flex items-center gap-4">
                <Search className="text-[var(--text-secondary)]" size={20} />
                <input
                    type="text"
                    placeholder="Search accounts..."
                    className="bg-transparent border-none outline-none text-white w-full placeholder-[var(--text-secondary)]"
                />
            </div>

            {loading ? (
                <div className="text-white">Loading accounts...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {accounts.map((account) => {
                        const id = getAccountId(account);
                        return (
                            <div
                                key={id}
                                onClick={() => navigate(`/accounts/${id}`)}
                                className="glass-panel p-6 cursor-pointer group hover:border-[var(--primary)] transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <CreditCard size={120} />
                                </div>

                                <div className="flex justify-between items-start mb-8 relative z-10">
                                    <div className={`badge ${account.type === 'EPARGNE' ? 'info' : 'success'}`}>
                                        {account.type}
                                    </div>
                                    <button
                                        onClick={(e) => handleDelete(e, account)}
                                        className="text-[var(--text-secondary)] hover:text-[var(--danger)] transition-colors p-2"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <div className="relative z-10">
                                    <h3 className="text-xl font-bold text-white mb-1">{account.name || `Account #${id}`}</h3>
                                    <p className="text-[var(--text-secondary)] text-sm mb-4">Current Balance</p>
                                    <div className="text-3xl font-bold text-white mb-4">
                                        {account.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                                    </div>

                                    <div className="flex justify-between items-center pt-4 border-t border-[var(--glass-border)]">
                                        <span className={`text-xs font-bold ${account.etat === 'ACTIVE' ? 'text-[var(--success)]' : 'text-[var(--danger)]'}`}>
                                            ● {account.etat}
                                        </span>
                                        <span className="text-xs text-[var(--text-secondary)] font-mono">
                                            ID: {id}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="w-full max-w-md relative">
                        {/* We need to adapt CreateAccount to be a modal or just render it inside a styled container */}
                        <CreateAccount
                            user={JSON.parse(localStorage.getItem('user'))}
                            onAccountCreated={() => {
                                setShowCreateModal(false);
                                fetchAccounts();
                            }}
                            onCancel={() => setShowCreateModal(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Accounts;
