import { useState } from 'react';
import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { LayoutDashboard, Users, CreditCard, Ticket, Beer, LogOut, Tags, Settings, Sun, Moon, Menu, X } from 'lucide-react';
import { useThemeStore } from '../store/themeStore';

export default function MainLayout() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { isDarkMode, toggleTheme } = useThemeStore();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Caja y Ventas', path: '/sales', icon: CreditCard },
    { name: 'Eventos', path: '/events', icon: Ticket },
    { name: 'Fidelización', path: '/loyalty', icon: Users },
    { name: 'Catálogo', path: '/catalog', icon: Beer },
    { name: 'Etiquetas', path: '/tags', icon: Tags },
    { name: 'Configuración', path: '/settings', icon: Settings },
  ];

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="layout-wrapper">
      
      {/* Mobile Header */}
      <header className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ color: 'hsl(var(--color-primary))' }}>
            <Beer size={24} />
          </div>
          <h2 style={{ fontSize: '1.25rem', margin: 0, color: 'hsl(var(--text-primary))' }}>Berenice</h2>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'hsl(var(--text-primary))',
            cursor: 'pointer',
            padding: '0.5rem'
          }}
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Sidebar Overlay (Mobile Only) */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'show' : ''}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ color: 'hsl(var(--color-primary))' }}>
              <Beer size={28} />
            </div>
            <h2 style={{ fontSize: '1.25rem', margin: 0, color: 'hsl(var(--text-primary))' }}>Berenice</h2>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={toggleTheme}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--text-secondary))',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
              title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button 
              onClick={closeSidebar}
              className="md:hidden"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--text-secondary))',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: 'var(--radius-md)',
                display: window.innerWidth > 768 ? 'none' : 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <nav style={{ flex: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem', overflowY: 'auto' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <Link 
                key={item.path} 
                to={item.path}
                onClick={closeSidebar}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  textDecoration: 'none',
                  color: isActive ? 'hsl(var(--color-primary))' : 'hsl(var(--text-secondary))',
                  background: isActive ? 'hsl(var(--color-primary) / 0.1)' : 'transparent',
                  fontWeight: isActive ? 500 : 400,
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid hsl(var(--color-surface-border))' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ fontWeight: 500, fontSize: '0.875rem', color: 'hsl(var(--text-primary))', margin: 0, textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user?.name}</p>
              <p style={{ fontSize: '0.75rem', color: 'hsl(var(--text-muted))', margin: 0 }}>{user?.role}</p>
            </div>
            <button 
              onClick={() => logout()}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'hsl(var(--text-muted))',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: 'var(--radius-md)',
              }}
              title="Cerrar sesión"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
