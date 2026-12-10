
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

import Sidebar from '../components/dashboard/Sidebar';
import Topbar from '../components/dashboard/Topbar';
import api from '../services/api';

import styles from './DashboardLayout.module.css';

function DashboardLayout() {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = sessionStorage.getItem('accessToken');

        if (!token) {
            navigate('/login', { replace: true });
            return;
        }

        api.defaults.headers.common.Authorization = `Bearer ${token}`;

        api.get('accounts/me/')
            .then((response) => setUser(response.data))
            .catch(() => {
                sessionStorage.removeItem('accessToken');
                delete api.defaults.headers.common.Authorization;
                navigate('/login', { replace: true });
            })
            .finally(() => setLoading(false));
    }, [navigate]);

    const handleLogout = () => {
        sessionStorage.removeItem('accessToken');
        delete api.defaults.headers.common.Authorization;
        navigate('/login', { replace: true });
    };

    if (loading) {
        return (
            <div className={styles.loading}>
                Loading your workspace...
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className={styles.dashboard}>
            <Sidebar />

            <div className={styles.mainArea}>
                <Topbar user={user} onLogout={handleLogout} />

                <main className={styles.content}>
                    <Outlet context={{ user }} />
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;
