import { useNavigate } from 'react-router-dom';
import { loginDemo } from '../lib/auth';
import Logo from '../components/Logo';

function Login() {
  const navigate = useNavigate();

  const handleDemoLogin = () => {
    loginDemo();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-card card">
        <div className="login-logo">
          <Logo size={36} />
          <h1>DevSync</h1>
        </div>
        <p className="login-subtitle">
          Collaborative code review with live cursors, inline comments,
          and AI-powered insights — all in your browser.
        </p>

        <div className="login-features">
          {[
            'Real-time collaborative editing',
            'Inline code annotations',
            'AI-powered diff analysis',
            'Multi-language support',
          ].map((feature) => (
            <div key={feature} className="login-feature">
              <span className="login-feature-dot" />
              {feature}
            </div>
          ))}
        </div>

        <button className="btn btn-primary btn-lg btn-full" onClick={handleDemoLogin}>
          Enter Demo →
        </button>

        <div className="login-divider">built for developers</div>

        <p style={{ fontSize: 12, color: 'var(--text-dim)' }}>
          No sign-up required for demo mode
        </p>
      </div>
    </div>
  );
}

export default Login;
