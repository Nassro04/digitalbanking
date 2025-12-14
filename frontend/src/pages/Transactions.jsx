import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ArrowUpRight, ArrowDownLeft, ArrowRight, Search } from 'lucide-react';

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);

    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    useEffect(() => {
        const fetchTransactions = async () => {
            if (!user) return;
            try {
                // Fetch accounts first
                const accountsRes = await axios.get(`/api/compte/comptes/search/findByUserId?userId=${user.id}`);
                const accounts = accountsRes.data._embedded ? accountsRes.data._embedded.comptes : [];

                // Fetch transactions for all accounts
                const transactionsPromises = accounts.map(acc =>
                    axios.get(`/api/transaction/process-transaction/by-account/${acc.id}`)
                );
                const transactionsResponses = await Promise.all(transactionsPromises);

                // Aggregate and sort transactions (newest first)
                const allTransactions = transactionsResponses
                    .flatMap(res => res.data)
                    .sort((a, b) => new Date(b.date) - new Date(a.date));

                setTransactions(allTransactions);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching transactions:", err);
                setLoading(false);
            }
        };
        fetchTransactions();
    }, [user]);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold text-white">Transactions</h2>
                <p className="text-[var(--text-secondary)]">History of all movements</p>
            </div>

            {/* Search Bar */}
            <div className="glass-panel p-4 flex items-center gap-4">
                <Search className="text-[var(--text-secondary)]" size={20} />
                <input
                    type="text"
                    placeholder="Search transactions..."
                    className="bg-transparent border-none outline-none text-white w-full placeholder-[var(--text-secondary)]"
                />
            </div>

            <div className="glass-panel p-6">
                {loading ? (
                    <div className="text-white">Loading transactions...</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-[var(--text-secondary)] border-b border-[var(--glass-border)]">
                                    <th className="pb-4 font-medium">Type</th>
                                    <th className="pb-4 font-medium">Date</th>
                                    <th className="pb-4 font-medium">Account ID</th>
                                    <th className="pb-4 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[var(--glass-border)]">
                                {transactions.map((t) => (
                                    <tr key={t.id || Math.random()} className="group hover:bg-[var(--bg-card)] transition-colors">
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
                                            {t.date ? new Date(t.date).toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td className="py-4 text-[var(--text-secondary)] font-mono text-sm">
                                            #{t.compteId}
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
                )}
            </div>
        </div>
    );
};

export default Transactions;
