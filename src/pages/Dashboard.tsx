import { useAuthStore } from '../store/authStore';

export default function Dashboard() {
  const { user } = useAuthStore();

  return (
    <div className="animate-fade-in" style={{ padding: '2rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Bienvenido, {user?.name}</h1>
        <p style={{ color: 'hsl(var(--text-secondary))' }}>Aquí tienes un resumen de la actividad reciente.</p>
      </header>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        {/* Placeholder Stat Cards */}
        {[
          { title: 'Ventas de Hoy', value: '$124,500', trend: '+12%' },
          { title: 'Nuevos Socios', value: '14', trend: '+2%' },
          { title: 'Asistentes en Evento', value: '342', trend: null }
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ color: 'hsl(var(--text-secondary))', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.5rem' }}>
              {stat.title}
            </h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '2rem', fontWeight: 600, color: 'hsl(var(--text-primary))' }}>
                {stat.value}
              </span>
              {stat.trend && (
                <span style={{ 
                  color: stat.trend.startsWith('+') ? 'hsl(var(--color-success))' : 'hsl(var(--color-danger))',
                  fontSize: '0.875rem',
                  fontWeight: 500
                }}>
                  {stat.trend}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
