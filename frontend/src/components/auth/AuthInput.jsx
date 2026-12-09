
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from './AuthInput.module.css';

function AuthInput({
    label,
    name,
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    autoComplete,
    required = true,
}) {
    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === 'password';

    const inputType = isPassword
        ? (showPassword ? 'text' : 'password')
        : type;

    return (
        <div className={styles.field}>

            <label htmlFor={name} className={styles.label}>
                {label}
            </label>

            <div className={`${styles.inputWrapper} ${error ? styles.inputError : ''}`}>
                <input
                    id={name}
                    name={name}
                    type={inputType}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    required={required}
                    className={styles.input}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                />

                {isPassword && (
                    <button
                        type="button"
                        className={styles.visibilityButton}
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                )}
            </div>

            {error && (
                <span
                    id={`${name}-error`}
                    className={styles.errorMessage}
                    role="alert"
                >
                    {error}
                </span>
            )}

        </div>
    );
}

export default AuthInput;
