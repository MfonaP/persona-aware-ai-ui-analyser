// This component defines a protected route that checks if the user is
// authenticated (by checking for a token in the AuthContext).
// If the user is not authenticated, it redirects them to the login page.
// If the user is authenticated, it renders the child components passed to it.
// This is used to protect certain routes in the app that should only be 
// accessible to logged-in users.


import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }) {
    const { token } = useAuth();

    if (!token) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default ProtectedRoute;