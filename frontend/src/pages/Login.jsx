
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LockKeyhole, AlertCircle } from 'lucide-react';

import AuthLayout from '../components/auth/AuthLayout';
import AuthInput from '../components/auth/AuthInput';
import Button from '../components/common/Button';
import api from '../services/api';

import styles from './Login.module.css';

function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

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

        if (!formData.username.trim()) {
            newErrors.username = 'Please enter your username.';
        }

        if (!formData.password) {
            newErrors.password = 'Please enter your password.';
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
            const response = await api.post('token/', {
                username: formData.username.trim(),
                password: formData.password,
            });

            // Temporary development approach:
            // Keep the access token for this browser tab/session.
            sessionStorage.setItem('accessToken', response.data.access);

            api.defaults.headers.common.Authorization =
                `Bearer ${response.data.access}`;

            navigate('/dashboard', { replace: true });

        } catch (error) {
            if (error.response?.status === 401) {
                setErrors({
                    general: 'Incorrect username or password. Please try again.',
                });
            } else {
                setErrors({
                    general: 'Unable to connect to Revisor. Please try again.',
                });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome back."
            subtitle="Sign in to continue your learning journey."
        >
            <form onSubmit={handleSubmit} className={styles.form} noValidate>

                {errors.general && (
                    <div className={styles.generalError} role="alert">
                        <AlertCircle size={18} />
                        <span>{errors.general}</span>
                    </div>
                )}

                <AuthInput
                    label="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    autoComplete="username"
                    error={errors.username}
                />

                <AuthInput
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    error={errors.password}
                />

                <Button type="submit" loading={loading}>
                    <LockKeyhole size={17} />
                    Sign in to Revisor
                </Button>

                <p className={styles.registerText}>
                    Don't have an account?{' '}
                    <Link to="/register">Create an account</Link>
                </p>

            </form>
        </AuthLayout>
    );
}

export default Login;
