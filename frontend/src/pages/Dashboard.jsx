import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';
import axios from 'axios';

const Dashboard = ({ user }) => {
    const [balance, setBalance] = useState(0);
    const [accountsCount, setAccountsCount] = useState(0);
    const [monthlyExpenses, setMonthlyExpenses] = useState(0);
    const [recentTransactions, setRecentTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [chartData, setChartData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch accounts
                const accountsRes = await axios.get(`/api/compte/comptes/search/findByUserId?userId=${user?.id}`);
                const accounts = accountsRes.data._embedded ? accountsRes.data._embedded.comptes : [];

                // Calculate total balance
                const totalBalance = accounts.reduce((acc, curr) => acc + curr.solde, 0);
                setBalance(totalBalance);
                setAccountsCount(accounts.length);

                // Fetch transactions for all accounts
                const transactionsPromises = accounts.map(acc =>
                    axios.get(`/api/transaction/process-transaction/by-account/${acc.id}`)
                );
                const transactionsResponses = await Promise.all(transactionsPromises);

                // Aggregate all transactions
                const allTransactions = transactionsResponses.flatMap(res => res.data);

                // Calculate Monthly Expenses (Sum of DEBITs in current month)
                const currentMonth = new Date().getMonth();
                const currentYear = new Date().getFullYear();
                const monthlyExpenses = allTransactions
                    .filter(t => {
                        const tDate = new Date(t.date);
                        return t.type === 'DEBIT' &&
                            tDate.getMonth() === currentMonth &&
                            tDate.getFullYear() === currentYear;
                    })
                    .reduce((acc, t) => acc + t.montant, 0);

                // Calculate Balance History (Last 7 days)
                const balanceHistory = [];
                let currentBalance = totalBalance;
                const today = new Date();

                // Sort transactions by date descending (newest first)
                const sortedTransactions = [...allTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));

                for (let i = 0; i < 7; i++) {
                    const date = new Date(today);
                    date.setDate(today.getDate() - i);
                    const dateStr = date.toLocaleDateString('en-US', { weekday: 'short' });

                    balanceHistory.unshift({ name: dateStr, balance: currentBalance });

                    // Adjust balance for the previous day
                    // Filter transactions that happened on 'date'
                    const dayTransactions = sortedTransactions.filter(t => {
                        const tDate = new Date(t.date);
                        return tDate.getDate() === date.getDate() &&
                            tDate.getMonth() === date.getMonth() &&
                            tDate.getFullYear() === date.getFullYear();
                    });

                    dayTransactions.forEach(t => {
                        if (t.type === 'CREDIT') {
                            currentBalance -= t.montant;
                        } else if (t.type === 'DEBIT' || t.type === 'VIREMENT') {
                            currentBalance += t.montant;
                        }
                    });
                }

                setMonthlyExpenses(monthlyExpenses);
                setRecentTransactions(allTransactions.slice(0, 5));
                setChartData(balanceHistory);
                setLoading(false);

            } catch (err) {
                console.error("Error loading dashboard data", err);
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, [user]);

    return (
        <div className="space-y-8">
            <header>
                <h2 className="text-3xl font-bold text-white">Dashboard</h2>
                <p className="text-[var(--text-secondary)]">Welcome back, {user?.name || 'Admin'}</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-panel p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <DollarSign size={100} />
                    </div>
                    <h3 className="text-[var(--text-secondary)] font-medium mb-2">Total Balance</h3>
                    <div className="text-4xl font-bold text-white mb-4">
                        {balance.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </div>
                    <div className="flex items-center gap-2 text-[var(--success)] text-sm font-medium">
                        <TrendingUp size={16} />
                        <span>+2.5% from last month</span>
                    </div>
                </div>

                <div className="glass-panel p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Activity size={100} />
                    </div>
                    <h3 className="text-[var(--text-secondary)] font-medium mb-2">Active Accounts</h3>
                    <div className="text-4xl font-bold text-white mb-4">{loading ? '...' : accountsCount}</div>
                    <div className="text-[var(--text-secondary)] text-sm">All systems operational</div>
                </div>

                <div className="glass-panel p-6 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <TrendingDown size={100} />
                    </div>
                    <h3 className="text-[var(--text-secondary)] font-medium mb-2">Monthly Expenses</h3>
                    <div className="text-4xl font-bold text-white mb-4">
                        {monthlyExpenses.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}
                    </div>
                    <div className="flex items-center gap-2 text-[var(--text-secondary)] text-sm">
                        <span>-12% from last month</span>
                    </div>
                </div>
            </div>

            {/* Chart Section */}
            <div className="glass-panel p-6">
                <h3 className="text-xl font-bold text-white mb-6">Balance History</h3>
                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" tickLine={false} axisLine={false} />
                            <YAxis stroke="var(--text-secondary)" tickLine={false} axisLine={false} tickFormatter={(value) => `€${value}`} />
                            <Tooltip
                                contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--glass-border)', borderRadius: '12px' }}
                                itemStyle={{ color: 'white' }}
                            />
                            <Area type="monotone" dataKey="balance" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
