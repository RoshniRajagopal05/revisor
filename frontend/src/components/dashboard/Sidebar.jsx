
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Files,
    ClipboardList,
    Layers3,
    BookOpen,
    Sparkles,
    PanelLeftClose,
} from 'lucide-react';

import styles from './Sidebar.module.css';

const navigation = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'My Documents', path: '/documents', icon: Files },
    { label: 'Quizzes', path: '/quizzes', icon: ClipboardList },
    { label: 'Flashcards', path: '/flashcards', icon: Layers3 },
];

function Sidebar() {
    return (
        <aside className={styles.sidebar}>
            <div className={styles.brand}>
                <span className={styles.brandIcon}>
                    <BookOpen size={22} />
                </span>
                <span>REVISOR<span className={styles.brandAccent}>.</span></span>
            </div>

            <div className={styles.workspaceLabel}>WORKSPACE</div>

            <nav className={styles.navigation}>
                {navigation.map(({ label, path, icon: Icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path === '/dashboard'}
                        className={({ isActive }) =>
                            `${styles.navLink} ${isActive ? styles.active : ''}`
                        }
                    >
                        <Icon size={19} strokeWidth={1.8} />
                        <span>{label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className={styles.sidebarBottom}>
                <div className={styles.tipCard}>
                    <Sparkles size={19} />
                    <h4>Keep learning.</h4>
                    <p>Small steps today create stronger knowledge tomorrow.</p>
                </div>

                <div className={styles.sidebarFooter}>
                    <span className={styles.footerIcon}>
                        <PanelLeftClose size={17} />
                    </span>
                    <span>Revisor workspace</span>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
