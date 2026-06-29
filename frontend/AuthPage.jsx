import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Alert from './Alert';
import LoadingSpinner from './LoadingSpinner';
import { authService } from './api';
import styles from './AuthPage.module.css';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin && !form.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!form.password) {
      newErrors.password = 'Password is required';
    } else if (form.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setAlert({ type: '', message: '' });

    try {
      if (isLogin) {
        const { data } = await authService.login({
          email: form.email,
          password: form.password,
        });
        onLogin(data.user);
        navigate('/dashboard');
      } else {
        const { data } = await authService.signup(form);
        setAlert({ type: 'success', message: data.message });
        setIsLogin(true);
        setForm({ username: '', email: '', password: '' });
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Something went wrong. Please try again.';
      setAlert({ type: 'error', message });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrors({});
    setAlert({ type: '', message: '' });
    setForm({ username: '', email: '', password: '' });
  };

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>Save Lives Through Donation</h1>
        <p className={styles.heroText}>
          Join BloodBridge to register as a donor, find compatible blood donors,
          and locate hospitals near you.
        </p>
        <div className={styles.bloodGroups}>
          {BLOOD_GROUPS.map((bg) => (
            <span key={bg} className={styles.bloodChip}>{bg}</span>
          ))}
        </div>
      </div>

      <div className={styles.formContainer}>
        <div className={styles.formCard}>
          <h2 className={styles.formTitle}>{isLogin ? 'Login' : 'Sign Up'}</h2>
          <p className={styles.formSubtitle}>
            {isLogin ? 'Welcome back! Sign in to continue.' : 'Create your BloodBridge account.'}
          </p>

          <Alert
            type={alert.type}
            message={alert.message}
            onClose={() => setAlert({ type: '', message: '' })}
          />

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            {!isLogin && (
              <div className={styles.field}>
                <label htmlFor="username">Username</label>
                <input
                  id="username"
                  name="username"
                  type="text"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  className={errors.username ? styles.inputError : ''}
                />
                {errors.username && <span className={styles.error}>{errors.username}</span>}
              </div>
            )}

            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className={errors.email ? styles.inputError : ''}
              />
              {errors.email && <span className={styles.error}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={errors.password ? styles.inputError : ''}
              />
              {errors.password && <span className={styles.error}>{errors.password}</span>}
            </div>

            <button type="submit" className={styles.submitBtn} disabled={loading}>
              {loading ? <LoadingSpinner size="small" /> : isLogin ? 'Login' : 'Sign Up'}
            </button>
          </form>

          <p className={styles.toggle}>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}
            <button type="button" onClick={toggleMode} className={styles.toggleBtn}>
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
