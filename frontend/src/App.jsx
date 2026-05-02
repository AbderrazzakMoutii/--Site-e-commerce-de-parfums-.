import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Home from './Pages/Home';
import Checkout from './Pages/Checkout';
import ShopIndex from './Pages/Products/Index';
import ProductShow from './Pages/Products/Show';
import AdminApp from './Pages/Admin/AdminApp';
import Login from './Pages/Auth/Login';
import Register from './Pages/Auth/Register';
import Orders from './Pages/Profile/Orders';

function AppRoutes() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-500">Chargement...</div>;
  }

  return (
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
