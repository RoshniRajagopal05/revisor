
import { BookOpen, Sparkles, Brain, Layers } from 'lucide-react';
import styles from './AuthLayout.module.css';

function AuthLayout({ children, title, subtitle }) {
    return (
        <main className={styles.authPage}>

            {/* Brand section */}
            <section className={styles.brandPanel}>

                <div className={styles.brandContent}>

                    <div className={styles.mobileLogo}>
                         <BookOpen size={23} />
                         <span>
                               REVISOR<span style={{ color: '#D99AA9' }}>.</span>
                         </span>
                    </div>

                    <div className={styles.brandMessage}>
                        <span className={styles.eyebrow}>
                            <Sparkles size={15} />
                            YOUR PERSONAL LEARNING SPACE
                        </span>

                        <h1>
                            Make learning
                            <br />
                            <span>more meaningful.</span>
                        </h1>

                        <p>
                            Turn your documents into knowledge.
                            Organize your learning, test your understanding
                            and make every revision count.
                        </p>
                    </div>

                    <div className={styles.featureList}>
                        <div>
                            <Brain size={19} />
                            <span>Learn with clarity</span>
                        </div>

                        <div>
                            <Layers size={19} />
                            <span>Organize your knowledge</span>
                        </div>

                        <div>
                            <Sparkles size={19} />
                            <span>Revise with confidence</span>
                        </div>
                    </div>

                    <p className={styles.brandFooter}>
                        A little progress every day adds up.
                    </p>

                </div>

                <div className={styles.decorativeCircle} />
                <div className={styles.decorativeCircleTwo} />

            </section>

            {/* Authentication section */}
            <section className={styles.formPanel}>

                <div className={styles.formContainer}>

                    <div className={styles.mobileLogo}>
                        <BookOpen size={21} />
                        <span>revisor.</span>
                    </div>

                    <div className={styles.formHeading}>
                        <h2>{title}</h2>
                        <p>{subtitle}</p>
                    </div>

                    {children}

                </div>

                <footer className={styles.formFooter}>
                    © {new Date().getFullYear()} Revisor. Made for curious minds.
                </footer>

            </section>

        </main>
    );
}

export default AuthLayout;
