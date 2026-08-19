import React, { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import api from '../lib/api';
import { Beer, Loader2, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const login = useAuthStore(state => state.login);
  const { isDarkMode, toggleTheme } = useThemeStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const { data } = await api.post('/auth/login', { username, password });
      login(data.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen animate-fade-in" style={{
      background: 'radial-gradient(circle at top right, hsl(var(--color-surface)), hsl(var(--color-bg)))',
      position: 'relative'
    }}>
      <button 
        onClick={toggleTheme}
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          background: 'hsl(var(--color-surface) / 0.5)',
          backdropFilter: 'blur(10px)',
          border: '1px solid hsl(var(--color-surface-border))',
          color: 'hsl(var(--text-secondary))',
          cursor: 'pointer',
          padding: '0.75rem',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)'
        }}
        title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className="glass-card" style={{ padding: '3rem', width: '100%', maxWidth: '400px' }}>
        
        <div className="flex flex-col items-center gap-4" style={{ marginBottom: '2rem' }}>
          <div style={{
            background: 'hsl(var(--color-primary) / 0.1)',
            padding: '1rem',
            borderRadius: 'var(--radius-full)',
            color: 'hsl(var(--color-primary))'
          }}>
            <Beer size={40} />
          </div>
          <h1 style={{ fontSize: '1.75rem', color: 'hsl(var(--text-primary))' }}>Berenice</h1>
          <p style={{ color: 'hsl(var(--text-muted))', fontSize: '0.875rem' }}>Ingresa tus credenciales para continuar</p>
        </div>

        {error && (
          <div style={{
            backgroundColor: 'hsl(var(--color-danger) / 0.1)',
            color: 'hsl(var(--color-danger))',
            padding: '0.75rem',
            borderRadius: 'var(--radius-md)',
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            border: '1px solid hsl(var(--color-danger) / 0.2)'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>Usuario</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="admin"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'hsl(var(--text-secondary))' }}>Contraseña</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={isSubmitting}
            style={{ width: '100%', height: '44px' }}
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Iniciar Sesión'}
          </button>
        </form>

      </div>
    </div>
  );
}
