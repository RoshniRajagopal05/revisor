
import { Search, LogOut, UserRound } from 'lucide-react';
import styles from './Topbar.module.css';

function Topbar({ user, onLogout }) {
    const username = user?.username || 'User';
    const initial = username.charAt(0).toUpperCase();

    return (
        <header className={styles.topbar}>

            <div className={styles.searchWrapper}>
                <Search size={19} />

                <input
                    type="search"
                    placeholder="Search your workspace..."
                    aria-label="Search your workspace"
                />

                <span className={styles.shortcut}>⌘ K</span>
            </div>

            <div className={styles.rightSection}>

                <div className={styles.userInfo}>
                    <div className={styles.avatar}>
                        {initial}
                    </div>

                    <div className={styles.userDetails}>
                        <span className={styles.username}>
                            {username}
                        </span>
                        <span className={styles.userRole}>
                            Revisor member
                        </span>
                    </div>
                </div>

                <button
                    type="button"
                    className={styles.logoutButton}
                    onClick={onLogout}
                    aria-label="Sign out"
                    title="Sign out"
                >
                    <LogOut size={18} />
                </button>

            </div>
        </header>
    );
}

export default Topbar;
