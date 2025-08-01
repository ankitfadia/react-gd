import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

// children is the page you're protecting (like <Dashboard />)
const PrivateRoute = ({ children }: { children: JSX.Element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

// This code runs only once — right after the component is added to the screen or mounts
  useEffect(() => {
    const checkAuth = async () => {
      try {
       // default Laravel Sanctum route that returns the currently authenticated user
        const res = await fetch('http://localhost:8000/api/user', {
          credentials: 'include',
        });

        setIsAuthenticated(res.ok);
      } catch {
        setIsAuthenticated(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuthenticated === null) return <div>Loading...</div>;
  if (!isAuthenticated) return <Navigate to="/login" />;

  return children;
};

export default PrivateRoute;
