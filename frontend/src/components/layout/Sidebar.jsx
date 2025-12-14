import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, ArrowRightLeft, LogOut } from 'lucide-react';

const Sidebar = ({ onLogout }) => {
    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/accounts', icon: Wallet, label: 'Accounts' },
        { path: '/transactions', icon: ArrowRightLeft, label: 'Transactions' },
    ];

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-[var(--bg-sidebar)] border-r border-[var(--glass-border)] flex flex-col p-6 z-50">
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[var(--primary)] to-[var(--accent)] flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-[var(--primary-glow)]">
                    DB
                </div>
                <h1 className="text-xl font-bold tracking-tight">Digital Bank</h1>
            </div>

            <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                ? 'bg-[var(--primary)] text-white shadow-md shadow-[var(--primary-glow)]'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-white'
                            }`
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="pt-6 border-t border-[var(--glass-border)]">
                <button
                    onClick={onLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-[var(--text-secondary)] hover:bg-[var(--bg-card)] hover:text-[var(--danger)] transition-colors"
                >
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
