import * as React from 'react';
import { useState, useEffect } from 'react';

export function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (count > 0) {
      setMessage(`Clicou ${count} ${count === 1 ? 'vez' : 'vezes'}! 🎉`);
    }
  }, [count]);

  const buttonStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'transform 0.2s, box-shadow 0.2s',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        <h1>🚀 Remote React Application</h1>
        <p style={{ fontSize: '1.1rem', opacity: 0.9 }}>
          Este é um micro-frontend React carregado dinamicamente via Module Federation!
        </p>
      </div>

      <div style={{
        border: '2px solid #667eea',
        borderRadius: '8px',
        padding: '2rem',
        background: 'white',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#667eea', marginTop: 0 }}>✅ React está funcionando!</h2>
        <p>Este componente React está sendo renderizado dentro do Angular Shell.</p>
        
        <ul style={{ lineHeight: '1.8' }}>
          <li>✅ Framework: <strong>React 18</strong></li>
          <li>✅ Bundler: <strong>Webpack + Module Federation</strong></li>
          <li>✅ Monorepo: <strong>Nx</strong></li>
          <li>✅ Integração: <strong>Angular + React</strong></li>
        </ul>
      </div>

      {/* Demonstração interativa com React Hooks */}
      <div style={{
        border: '2px solid #764ba2',
        borderRadius: '8px',
        padding: '2rem',
        background: '#f8f9fa',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#764ba2', marginTop: 0 }}>⚛️ React Hooks em Ação!</h2>
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
          Demonstração com <strong>useState</strong> e <strong>useEffect</strong>
        </p>
        
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '8px',
          marginBottom: '1.5rem',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: '#667eea',
            marginBottom: '1rem'
          }}>
            {count}
          </div>
          
          {message && (
            <div style={{
              background: '#e8f5e9',
              color: '#2e7d32',
              padding: '0.75rem',
              borderRadius: '6px',
              marginBottom: '1rem',
              fontWeight: '500'
            }}>
              {message}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            style={buttonStyle}
            onClick={() => setCount(count + 1)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
          >
            ➕ Incrementar
          </button>
          
          <button
            style={{
              ...buttonStyle,
              background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            }}
            onClick={() => setCount(count - 1)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
          >
            ➖ Decrementar
          </button>
          
          <button
            style={{
              ...buttonStyle,
              background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            }}
            onClick={() => {
              setCount(0);
              setMessage('');
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
          >
            🔄 Resetar
          </button>
        </div>

        <p style={{ 
          marginTop: '1.5rem', 
          fontSize: '0.9rem', 
          color: '#666',
          fontStyle: 'italic'
        }}>
          💡 Este contador usa <code>useState</code> e <code>useEffect</code> do React!
        </p>
      </div>
    </div>
  );
}

export default App;
