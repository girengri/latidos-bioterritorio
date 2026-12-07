import { Navigate, Outlet } from 'react-router-dom';
import { leerUsuario } from '../services/storage';

export default function ProtectedRoute() {
  const usuario = leerUsuario();

  // Si no hay usuario, lo enviamos a la pantalla de registro
  if (!usuario) {
    return <Navigate to="/auth" replace />;
  }

  // Si hay usuario, le permitimos ver la página
  return <Outlet />;
}