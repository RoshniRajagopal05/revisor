
import { LoaderCircle } from 'lucide-react';
import styles from './Button.module.css';

function Button({
    children,
    type = 'button',
    variant = 'primary',
    loading = false,
    disabled = false,
    onClick,
}) {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`${styles.button} ${styles[variant]}`}
        >
            {loading ? (
                <>
                    <LoaderCircle size={18} className={styles.spinner} />
                    Please wait...
                </>
            ) : (
                children
            )}
        </button>
    );
}

export default Button;
