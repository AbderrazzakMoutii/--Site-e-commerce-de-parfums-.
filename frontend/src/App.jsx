import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Eager load Home for better LCP
import Home from './Pages/Home';

// Lazy loading other components
const Checkout = lazy(() => import('./Pages/Checkout'));
const ShopIndex = lazy(() => import('./Pages/Products/Index'));
const ProductShow = lazy(() => import('./Pages/Products/Show'));
const AdminApp = lazy(() => import('./Pages/Admin/AdminApp'));
const Login = lazy(() => import('./Pages/Auth/Login'));
const Register = lazy(() => import('./Pages/Auth/Register'));
const Orders = lazy(() => import('./Pages/Profile/Orders'));

function AppRoutes() {
  const { user, loading } = useAuth();

  // Keep-alive: Ping backend every 5 minutes to prevent Railway sleep
  useEffect(() => {
    const ping = () => {
      fetch('https://projetparfums-production.up.railway.app/api/health')
        .then(() => console.log('Backend keep-alive ping successful'))
        .catch(() => console.log('Backend keep-alive ping failed (server may be down)'));
    };
    
    // Delay initial ping by 10 seconds to avoid interfering with initial page load
    const initialDelay = setTimeout(ping, 10000);
    
    const interval = setInterval(ping, 5 * 60 * 1000); // 5 minutes
    return () => {
      clearTimeout(initialDelay);
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">Chargement...</div>;
  }

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white text-gold-600 font-bold tracking-[0.2em]">MOUTII...</div>}>
      <Routes>
        <Route path="/"               element={<Home />} />
        <Route path="/shop"           element={<ShopIndex />} />
        <Route path="/products/:slug" element={<ProductShow />} />
        <Route path="/checkout"       element={user ? <Checkout /> : <Navigate to="/login" replace />} />
        <Route path="/orders"         element={user ? <Orders /> : <Navigate to="/login" replace />} />
        <Route path="/login"          element={user ? <Navigate to={user.is_admin ? "/admin" : "/"} replace /> : <Login />} />
        <Route path="/register"       element={user ? <Navigate to="/" replace /> : <Register />} />
        
        {/* Admin Routes */}
        <Route path="/admin/*" element={
            user && user.is_admin ? <AdminApp /> : <Navigate to="/" replace />
        } />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App;
