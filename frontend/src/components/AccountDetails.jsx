import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CreateTransaction from './CreateTransaction';

const AccountDetails = ({ accountId, onBack }) => {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showTransactionForm, setShowTransactionForm] = useState(false);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`/api/reporting/reports/comptes/${accountId}`);
            setReport(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching report:", err);
            setError("Failed to load report. Ensure Reporting Service is running.");
            setLoading(false);
        }
    };

    useEffect(() => {
        if (accountId) {
            fetchReport();
        }
    }, [accountId]);

    const handleTransactionCreated = () => {
        setShowTransactionForm(false);
        fetchReport(); // Refresh data
    };

    if (loading) return <div className="glass-panel" style={{ padding: '20px', color: 'white' }}>Loading details...</div>;
    if (error) return <div className="error">{error} <button onClick={onBack}>Back</button></div>;
    if (!report) return <div className="glass-panel" style={{ padding: '20px', color: 'white' }}>No data found.</div>;

    return (
        <div className="account-details">
            <div className="details-header">
                <button className="secondary" onClick={onBack}>← Back to Dashboard</button>
                <button onClick={() => setShowTransactionForm(!showTransactionForm)}>
                    {showTransactionForm ? 'Cancel' : '+ New Transaction'}
                </button>
            </div>

            <div className="details-card">
                <h2 style={{ marginTop: 0 }}>Account Overview</h2>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
                    <div>
                        <p style={{ color: 'var(--text-secondary)', margin: 0 }}>Total Balance</p>
                        <p className="account-balance" style={{ margin: '5px 0' }}>
                            {report.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                        </p>
                    </div>
                    <div className="badge type">ID: {report.compteId}</div>
                </div>
            </div>

            {showTransactionForm && (
                <CreateTransaction
                    accountId={accountId}
                    onTransactionCreated={handleTransactionCreated}
                    onCancel={() => setShowTransactionForm(false)}
                />
            )}

            <h3>Recent Transactions</h3>
            {report.transactions && report.transactions.length > 0 ? (
                <table className="transaction-table">
                    <thead>
                        <tr>
                            <th>Transaction ID</th>
                            <th>Type</th>
                            <th>Date</th>
                            <th>Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {report.transactions.map((t) => (
                            <tr key={t.id}>
                                <td style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>
                                    #{t.id}
                                </td>
                                <td><span className={`badge ${t.type === 'CREDIT' ? 'status' : 'type'}`}>{t.type}</span></td>
                                <td>{new Date(t.date).toLocaleDateString()}</td>
                                <td style={{
                                    color: t.type === 'CREDIT' ? '#34d399' : '#f87171',
                                    fontWeight: 'bold',
                                    textAlign: 'right'
                                }}>
                                    {t.type === 'DEBIT' ? '-' : '+'}{t.montant.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div className="glass-panel" style={{ padding: '20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No transactions found for this account.
                </div>
            )}
        </div>
    );
};

export default AccountDetails;
