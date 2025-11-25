import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
    const { isLoggedIn, isLoading } = useAuth();
    
    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a1d4d]"></div>
            </div>
        );
    }
    
    return isLoggedIn ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;