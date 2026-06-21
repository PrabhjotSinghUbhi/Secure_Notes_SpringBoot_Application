import { useState } from 'react';
import PropTypes from 'prop-types';

export default function AuthCard({ mode, loading, error, onSubmit, onModeChange }) {
  const [form, setForm] = useState({ username: '', password: '' });
  let submitLabel = 'Create account';
  let toggleLabel = 'Already have an account? Login';

  if (mode === 'login') {
    submitLabel = 'Login';
    toggleLabel = 'Need an account? Register';
  }

  if (loading) {
    submitLabel = 'Please wait...';
  }

  function handleModeToggle() {
    if (mode === 'login') {
      onModeChange('register');
      return;
    }

    onModeChange('login');
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
  }

  return (
    <div className="auth-card panel">
      <div className="section-kicker">Secure Notes</div>
      <h1>Keep private notes behind JWT auth.</h1>
      <p className="muted">A simple React and Spring Boot project for CRUD, ownership checks, and role-based access.</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Username
          <input name="username" value={form.username} onChange={handleChange} autoComplete="username" />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} autoComplete="off" />
        </label>

        {error ? <div className="alert">{error}</div> : null}

        <button className="primary-button" type="submit" disabled={loading}>
          {submitLabel}
        </button>
      </form>

      <button className="link-button" type="button" onClick={handleModeToggle}>
        {toggleLabel}
      </button>

      <div className="hint-box">
        <strong>Demo access</strong>
        <span>demo / demo123</span>
        <span>admin / admin123</span>
      </div>
    </div>
  );
}

AuthCard.propTypes = {
  mode: PropTypes.oneOf(['login', 'register']).isRequired,
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  onSubmit: PropTypes.func.isRequired,
  onModeChange: PropTypes.func.isRequired
};

AuthCard.defaultProps = {
  error: ''
};
