function Login() {
    const handleLogin = () => {
        window.location.href = `${import.meta.env.VITE_API_URL}/auth/github`
    };

  const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    background: '#0f1628',
    border: '1px solid #263050',
    borderRadius: '16px',
    padding: '48px',
    textAlign: 'center',
    maxWidth: '420px',
    width: '100%'
  },
  title: {
    fontSize: '36px',
    fontWeight: '800',
    color: '#4f8ef7',
    marginBottom: '12px'
  },
  subtitle: {
    color: '#8b9cc4',
    fontSize: '15px',
    lineHeight: '1.7',
    marginBottom: '32px'
  },
  button: {
    background: '#1a2440',
    color: '#e8edf8',
    border: '1px solid #263050',
    borderRadius: '8px',
    padding: '12px 24px',
    fontSize: '15px',
    cursor: 'pointer',
    width: '100%'
  }
};


    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>DevSync</h1>
            <p style={styles.subtitle}>Collaborative code review with live cursors,
          voice annotations and AI-powered insights</p>
            <button onClick={handleLogin} styles={styles.button}>Sign in with Github</button>
            </div>
        </div>
    );
}

export default Login