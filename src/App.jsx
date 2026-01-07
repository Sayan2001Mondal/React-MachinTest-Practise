import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./layouts/navbar";
import Todo from "./pages/Todo";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";

function App() {
  const { user } = useAuth();

  return (
    <>
      {/* Show Navbar only when logged in */}
      {user && <Navbar />}

      <Routes>
        {/* Login */}
        <Route
          path="/login"
          element={user ? <Navigate to="/products" replace /> : <Login />}
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={user ? <Navigate to="/products" replace /> : <Signup />}
        />

        {/* Products (Protected) */}
        <Route
          path="/todo"
          element={
            <ProtectedRoute>
              <Todo />
            </ProtectedRoute>
          }
        />
         <Route
          path="/products"
          element={
            <ProtectedRoute>
              <ProductList />
            </ProtectedRoute>
          }
        />
         <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

        {/* Default / Fallback */}
        <Route
          path="*"
          element={<Navigate to={user ? "/products" : "/login"} replace />}
        />
      </Routes>
    </>
  );
}

export default App;
