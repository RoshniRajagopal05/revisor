
import { useOutletContext } from 'react-router-dom';
import {
    FileText,
    ClipboardList,
    Layers3,
    Plus,
    ArrowUpRight,
    Sparkles,
} from 'lucide-react';

import styles from './Dashboard.module.css';

const stats = [
    {
        label: 'Total documents',
        value: '0',
        description: 'Your saved study materials',
        icon: FileText,
    },
    {
        label: 'Quizzes completed',
        value: '0',
        description: 'Test your understanding',
        icon: ClipboardList,
    },
    {
        label: 'Flashcards created',
        value: '0',
        description: 'Build your memory',
        icon: Layers3,
    },
];

function Dashboard() {
    const { user } = useOutletContext();

    return (
        <div className={styles.dashboardContent}>

            <section className={styles.welcomeSection}>
                <div>
                    <span className={styles.eyebrow}>
                        <Sparkles size={15} />
                        YOUR LEARNING SPACE
                    </span>

                    <h1>
                        Welcome back, {user.username}.
                    </h1>

                    <p>
                        Your knowledge journey starts here.
                        What would you like to work on today?
                    </p>
                </div>

                <button
                    type="button"
                    className={styles.createButton}
                    onClick={() => window.location.assign('/documents')}
                >
                    <Plus size={18} />
                    Add document
                </button>
            </section>

            <section className={styles.statsGrid}>
                {stats.map(({ label, value, description, icon: Icon }) => (
                    <article className={styles.statCard} key={label}>
                        <div className={styles.statTop}>
                            <span>{label}</span>
                            <div className={styles.statIcon}>
                                <Icon size={20} />
                            </div>
                        </div>

                        <strong>{value}</strong>
                        <p>{description}</p>
                    </article>
                ))}
            </section>

            <section className={styles.workspaceSection}>
                <div className={styles.sectionHeading}>
                    <div>
                        <h2>Get started</h2>
                        <p>Choose how you want to learn today.</p>
                    </div>
                </div>

                <div className={styles.actionGrid}>
                    <article className={styles.actionCard}>
                        <div className={styles.actionIcon}>
                            <FileText size={23} />
                        </div>
                        <h3>Organize your documents</h3>
                        <p>
                            Save your study materials and keep
                            everything in one place.
                        </p>
                        <span>Coming next <ArrowUpRight size={15} /></span>
                    </article>

                    <article className={styles.actionCard}>
                        <div className={styles.actionIcon}>
                            <ClipboardList size={23} />
                        </div>
                        <h3>Practice with quizzes</h3>
                        <p>
                            Turn your documents into questions
                            and test your understanding.
                        </p>
                        <span>Coming soon <ArrowUpRight size={15} /></span>
                    </article>

                    <article className={styles.actionCard}>
                        <div className={styles.actionIcon}>
                            <Layers3 size={23} />
                        </div>
                        <h3>Review with flashcards</h3>
                        <p>
                            Create question-and-answer cards
                            to reinforce what you've learned.
                        </p>
                        <span>Coming soon <ArrowUpRight size={15} /></span>
                    </article>
                </div>
            </section>

        </div>
    );
}

export default Dashboard;
