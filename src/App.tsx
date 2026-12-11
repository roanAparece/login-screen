import { useState, type FormEvent, type ReactNode } from 'react';
import './App.css';

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function App() {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [signedIn, setSignedIn] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (studentId.trim() === '' || password === '') {
      setError('Enter your Student ID and password.');
      return;
    }

    setError('');
    setSignedIn(true);
  };

  const signOut = () => {
    setSignedIn(false);
    setStudentId('');
    setPassword('');
  };

  return (
    <main className="app">
      <div className="login">
        <header className="login-header">
          <span className="circle circle-big" />
          <span className="circle circle-small" />

          <div className="logo">
            <Icon>
              <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
              <path d="M22 10v6" />
              <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
            </Icon>
          </div>

          <h1>{signedIn ? 'Welcome back' : 'Student Login'}</h1>
          <p className="subtitle">
            {signedIn
              ? `Signed in as ${studentId.trim()}.`
              : 'Sign in to access your student portal.'}
          </p>
        </header>

        {signedIn ? (
          <section className="login-card">
            <p className="welcome-text">You are now signed in.</p>
            <button className="sign-in" type="button" onClick={signOut}>
              Sign Out
            </button>
          </section>
        ) : (
          <form className="login-card" onSubmit={handleSubmit} noValidate>
            <label className="field">
              <span className="field-label">Student ID</span>
              <span className="input-wrap">
                <Icon>
                  <path d="M16 10h2" />
                  <path d="M16 14h2" />
                  <path d="M6.17 15a3 3 0 0 1 5.66 0" />
                  <circle cx="9" cy="11" r="2" />
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                </Icon>
                <input
                  type="text"
                  placeholder="e.g. 2026-00123"
                  value={studentId}
                  onChange={(event) => setStudentId(event.target.value)}
                  autoComplete="username"
                />
              </span>
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <span className="input-wrap">
                <Icon>
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </Icon>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                />
              </span>
            </label>

            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}

            <button className="sign-in" type="submit">
              Sign In
            </button>

            <button className="forgot-link" type="button">
              Forgot Password?
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default App;
