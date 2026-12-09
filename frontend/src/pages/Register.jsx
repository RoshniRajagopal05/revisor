
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Sparkles } from 'lucide-react';

import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import Button from '../components/common/Button';
import api from '../services/api';

import styles from './Register.module.css';

function Register() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const password = formData.password;

const strengthChecks = [
    password.length >= 8,
    /[A-Z]/.test(password) && /[a-z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
];

const strengthScore = strengthChecks.filter(Boolean).length;

const strengthLevel =
    strengthScore <= 1 ? 'weak' :
    strengthScore <= 2 ? 'fair' : 'strong';

const strengthLabel = {
    weak: 'Weak',
    fair: 'Fair',
    strong: 'Strong',
}[strengthLevel];

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: '',
            general: '',
        }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (formData.username.trim().length < 3) {
            newErrors.username = 'Username must contain at least 3 characters.';
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Enter a valid email address.';
        }

        if (formData.password.length < 8) {
            newErrors.password = 'Password must contain at least 8 characters.';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match.';
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        setErrors({});

        try {
            await api.post('accounts/register/', {
                username: formData.username.trim(),
                email: formData.email.trim(),
                password: formData.password,
            });

            setSuccess(true);
        } catch (error) {
            const responseData = error.response?.data;

            if (responseData && typeof responseData === 'object') {
                const backendErrors = {};

                Object.entries(responseData).forEach(([field, messages]) => {
                    backendErrors[field] = Array.isArray(messages)
                        ? messages.join(' ')
                        : String(messages);
                });

                setErrors(backendErrors);
            } else {
                setErrors({
                    general: 'Unable to connect to the server. Please try again.',
                });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title={success ? 'You’re all set.' : 'Create your account.'}
            subtitle={
                success
                    ? 'Your Revisor account has been created successfully.'
                    : 'Start building better learning habits, one document at a time.'
            }
        >
            {success ? (
                <div className={styles.successPanel}>
                    <CheckCircle2 size={52} />
                    <h3>Welcome to Revisor!</h3>
                    <p>
                        Your account has been created. You can now sign in
                        and begin your learning journey.
                    </p>
                    <Link to="/login" className={styles.submitLink}>
                        Continue to login
                    </Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className={styles.form} noValidate>

                    {errors.general && (
                        <div className={styles.generalError} role="alert">
                            {errors.general}
                        </div>
                    )}

                    <AuthInput
                        label="Username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Choose a username"
                        autoComplete="username"
                        error={errors.username}
                    />

                    <AuthInput
                        label="Email address"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        autoComplete="email"
                        error={errors.email}
                    />

                    <AuthInput
                        label="Password"
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Create a strong password"
                        autoComplete="new-password"
                        error={errors.password}
                    />

                    <AuthInput
                        label="Confirm password"
                        name="confirmPassword"
                        type="password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder="Enter your password again"
                        autoComplete="new-password"
                        error={errors.confirmPassword}
                    />

                    {formData.password && (
    <div className={styles.passwordStrength}>

        <div className={styles.strengthHeader}>
            <span>Password strength</span>
            <span className={styles[strengthLevel]}>
                {strengthLabel}
            </span>
        </div>

        <div className={`${styles.strengthMeter} ${styles[strengthLevel]}`}>
            {[1, 2, 3, 4].map((level) => (
                <span
                    key={level}
                    className={`${styles.strengthSegment} ${
                        strengthScore >= level ? styles.active : ''
                    }`}
                />
            ))}
        </div>

        <p className={styles.strengthHint}>
            Use 8+ characters with uppercase, numbers and symbols
            for a stronger password.
        </p>

    </div>
)}

                    <Button type="submit" loading={loading}>
                        Create account
                    </Button>

                    <p className={styles.loginText}>
                        Already have an account?{' '}
                        <Link to="/login">Sign in</Link>
                    </p>

                </form>
            )}
        </AuthLayout>
    );
}

export default Register;
