import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Login.css';

export const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSignup) {
      localStorage.setItem('user', JSON.stringify({ name, email }));
    } else {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user || user.email !== email) {
        alert('User not found! Please sign up first.');
        return;
      }
    }
    const storedUser = JSON.parse(localStorage.getItem('user'));
    navigate('/dashboard', { state: { name: storedUser?.name || email } });
  };

  const handleGuest = () => {
    localStorage.setItem('user', JSON.stringify({ name: 'Guest', email: 'guest' }));
    navigate('/dashboard', { state: { name: 'Guest' } });
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-brand">My ToDo List 🌸</h1>
        <p className="login-subtitle">
          {isSignup ? 'Create your account' : 'Welcome back!'}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="login-field">
              <label>Your Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          <div className="login-field">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="login-field">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <button className="guest-btn" onClick={handleGuest}>
          Continue as Guest 👀
        </button>

        <p className="login-toggle">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <span onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? ' Login' : ' Sign Up'}
          </span>
        </p>
      </div>
    </div>
  );
};