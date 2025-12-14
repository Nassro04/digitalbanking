import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Accounts = ({ onSelectAccount, onCreateAccount }) => {
    const [accounts, setAccounts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAccounts = async () => {
        try {
            setLoading(true);
            const response = await axios.get('/api/compte/comptes');
            if (response.data._embedded && response.data._embedded.comptes) {
                setAccounts(response.data._embedded.comptes);
            } else {
                setAccounts(response.data);
            }
            setLoading(false);
        } catch (err) {
            console.error("Error fetching accounts:", err);
            setError("Failed to load accounts. Ensure Compte Service is running.");
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAccounts();
    }, []);

    const handleDelete = async (e, account) => {
        e.stopPropagation(); // Prevent card click
        if (!window.confirm("Are you sure you want to delete this account?")) return;

        try {
            // Get ID
            let id = account.id;
            if (!id && account._links && account._links.self) {
                const href = account._links.self.href;
                id = href.substring(href.lastIndexOf('/') + 1);
            }

            await axios.delete(`/api/compte/comptes/${id}`);
            fetchAccounts(); // Refresh list
        } catch (err) {
            console.error("Error deleting account:", err);
            alert("Failed to delete account.");
        }
    };

    if (loading) return <div>Loading accounts...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="accounts-list">
            <div className="list-header">
                <h2>Your Accounts</h2>
                <button onClick={onCreateAccount}>+ New Account</button>
            </div>
            <ul>
                {accounts.map((account, index) => (
                    <li key={account.id || account._links.self.href}
                        onClick={() => onSelectAccount(account)}
                        style={{ animationDelay: `${index * 0.1}s` }}
                        className="animate-fade-in">
                        <div className="account-card">
                            <div className="card-header">
                                <span className="badge type">{account.type}</span>
                                <button className="delete-btn" onClick={(e) => handleDelete(e, account)}>
                                    Delete
                                </button>
                            </div>
                            <div className="account-balance">
                                {account.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                            </div>
                            <div className="account-meta">
                                <span className="badge status">{account.etat}</span>
                                <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>ID: {account.id}</span>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Accounts;
