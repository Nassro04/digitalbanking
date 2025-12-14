import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Plus, ArrowUpRight, ArrowDownLeft, ArrowRight, ArrowRightLeft } from 'lucide-react';
import CreateTransaction from '../components/CreateTransaction'; // Refactor this later

const AccountDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showTransactionForm, setShowTransactionForm] = useState(false);

    const fetchReport = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`/api/reporting/reports/comptes/${id}`);
            setReport(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching report:", err);
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchReport();
        }
    }, [id]);

    if (loading) return <div className="text-white p-8">Loading details...</div>;
    if (!report) return <div className="text-white p-8">Account not found.</div>;

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => navigate('/accounts')}
                    className="p-2 rounded-lg hover:bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h2 className="text-3xl font-bold text-white">{report.compte?.name || 'Account Details'}</h2>
                    <p className="text-[var(--text-secondary)]">ID: {id}</p>
                </div>
            </div>

            {/* Overview Card */}
            <div className="glass-panel p-8 bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-dark)] border-[var(--primary-glow)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                    <ArrowRightLeft size={150} />
                </div>

                <div className="relative z-10">
                    <p className="text-[var(--text-secondary)] mb-2">Total Balance</p>
                    <h1 className="text-5xl font-bold text-white mb-6">
                        {report.solde.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </h1>

                    <div className="flex gap-4">
                        <button
                            onClick={() => setShowTransactionForm(true)}
                            className="btn-primary flex items-center gap-2"
                        >
                            <Plus size={20} />
                            New Transaction
                        </button>
                    </div>
                </div>
            </div>

            {/* Transactions List */}
            <div className="glass-panel p-6">
                <h3 className="text-xl font-bold text-white mb-6">Recent Transactions</h3>

                {report.transactions && report.transactions.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-[var(--text-secondary)] border-b border-[var(--glass-border)]">
                                    <th className="pb-4 font-medium">Type</th>
                                    <th className="pb-4 font-medium">Date</th>
                                    <th className="pb-4 font-medium">Transaction ID</th>
                                    <th className="pb-4 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--glass-border)]">
                                {report.transactions.map((t) => (
                                    <tr key={t.id} className="group hover:bg-[var(--bg-card)] transition-colors">
                                        <td className="py-4 flex items-center gap-3">
                                            <div className={`p-2 rounded-full ${t.type === 'CREDIT' ? 'bg-[rgba(16,185,129,0.1)] text-[var(--success)]' :
                                                t.type === 'DEBIT' ? 'bg-[rgba(239,68,68,0.1)] text-[var(--danger)]' :
                                                    'bg-[rgba(99,102,241,0.1)] text-[var(--primary)]'
                                                }`}>
                                                {t.type === 'CREDIT' ? <ArrowDownLeft size={18} /> :
                                                    t.type === 'DEBIT' ? <ArrowUpRight size={18} /> :
                                                        <ArrowRight size={18} />}
                                            </div>
                                            <span className="font-medium text-white">{t.type}</span>
                                        </td>
                                        <td className="py-4 text-[var(--text-secondary)]">
                                            {new Date(t.date).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 text-[var(--text-secondary)] font-mono text-sm">
                                            #{t.id}
                                        </td>
                                        <td className={`py-4 text-right font-bold ${t.type === 'CREDIT' ? 'text-[var(--success)]' : 'text-[var(--text-primary)]'
                                            }`}>
                                            {t.type === 'DEBIT' ? '-' : '+'}{t.montant.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-10 text-[var(--text-secondary)]">
                        No transactions found.
                    </div>
                )}
            </div>

            {showTransactionForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
                    <div className="w-full max-w-md">
                        <CreateTransaction
                            accountId={id}
                            onTransactionCreated={() => {
                                setShowTransactionForm(false);
                                fetchReport();
                            }}
                            onCancel={() => setShowTransactionForm(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountDetails;
