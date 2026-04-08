import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api.js';
import { saveSession } from '../session.js';

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const user = await loginUser(form);
      saveSession({ id: user.id, username: user.username });
      navigate('/home');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="card">
      <h1>Login</h1>
      <p className="muted">Login stores the user session in localStorage.</p>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Username</label>
        <input name="username" value={form.username} onChange={handleChange} required />

        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} required />

        <button className="primary" type="submit">Login</button>
      </form>
      <p className="helper">New user? <Link to="/register">Create an account</Link></p>
    </section>
  );
}

export default Login;
