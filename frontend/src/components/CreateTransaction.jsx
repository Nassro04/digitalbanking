import React, { useState } from 'react';
import axios from 'axios';
import { X, Check, ArrowRightLeft } from 'lucide-react';

const CreateTransaction = ({ accountId, onTransactionCreated, onCancel }) => {
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('DEBIT');
    const [compteDestId, setCompteDestId] = useState('');
    const [loading, setLoading] = useState(false);
    const [userAccounts, setUserAccounts] = useState([]);
    const [loadingAccounts, setLoadingAccounts] = useState(false);

    React.useEffect(() => {
        const fetchAccounts = async () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                const user = JSON.parse(storedUser);
                setLoadingAccounts(true);
                try {
                    const response = await axios.get(`/api/compte/comptes/search/findByUserId?userId=${user.id}`);
                    const accounts = response.data._embedded ? response.data._embedded.comptes : [];
                    // Filter out the current source account
                    setUserAccounts(accounts.filter(acc => acc.id.toString() !== accountId.toString()));
                } catch (err) {
                    console.error("Error fetching accounts", err);
                } finally {
                    setLoadingAccounts(false);
                }
            }
        };
        fetchAccounts();
    }, [accountId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = {
                montant: parseFloat(amount),
                type: type,
                compteId: accountId,
                description: "Transaction via Web"
            };

            if (type === 'VIREMENT') {
                payload.compteDestId = compteDestId;
            }

            await axios.post('/api/transaction/process-transaction', payload);
            setLoading(false);
            onTransactionCreated();
        } catch (err) {
            console.error("Error creating transaction:", err);
            setLoading(false);
            alert("Transaction failed. Please check balance or details.");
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

            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-full bg-[rgba(99,102,241,0.1)] text-[var(--primary)]">
                    <ArrowRightLeft size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">New Transaction</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Amount</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors font-mono text-lg"
                        placeholder="0.00"
                        required
                    />
                </div>

                <div>
                    <label className="block text-[var(--text-secondary)] mb-2 text-sm">Transaction Type</label>
                    <div className="grid grid-cols-3 gap-2">
                        {['DEBIT', 'CREDIT', 'VIREMENT'].map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => setType(t)}
                                className={`p-2 rounded-lg text-sm font-bold transition-all ${type === t
                                    ? 'bg-[var(--primary)] text-white shadow-lg shadow-[var(--primary-glow)]'
                                    : 'bg-[var(--bg-dark)] text-[var(--text-secondary)] hover:bg-[var(--bg-card)]'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {type === 'VIREMENT' && (
                    <div className="animate-in slide-in-from-top-2 duration-200">
                        <label className="block text-[var(--text-secondary)] mb-2 text-sm">Destination Account</label>
                        {loadingAccounts ? (
                            <div className="text-sm text-[var(--text-secondary)]">Loading accounts...</div>
                        ) : (
                            <select
                                value={compteDestId}
                                onChange={(e) => setCompteDestId(e.target.value)}
                                className="w-full bg-[var(--bg-dark)] border border-[var(--glass-border)] rounded-lg p-3 text-white focus:border-[var(--primary)] focus:outline-none transition-colors"
                                required
                            >
                                <option value="">Select an account</option>
                                {userAccounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>
                                        {acc.name} (ID: {acc.id}) - {acc.solde}€
                                    </option>
                                ))}
                            </select>
                        )}
                    </div>
                )}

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
                        {loading ? 'Processing...' : (
                            <>
                                <Check size={18} />
                                Confirm
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CreateTransaction;
