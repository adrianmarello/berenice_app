import { createBrowserRouter } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      // Placeholders for other pages
      { path: 'sales', element: <div className="p-8">Módulo de Ventas (En desarrollo)</div> },
      { path: 'events', element: <div className="p-8">Módulo de Eventos (En desarrollo)</div> },
      { path: 'loyalty', element: <div className="p-8">Módulo de Fidelización (En desarrollo)</div> },
      { path: 'catalog', element: <div className="p-8">Módulo de Catálogo (En desarrollo)</div> },
      { path: 'tags', element: <div className="p-8">Módulo de Etiquetas (En desarrollo)</div> },
      { path: 'settings', element: <div className="p-8">Configuración (En desarrollo)</div> },
    ],
  },
]);
