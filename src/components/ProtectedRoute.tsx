// src/components/ProtectedRoute.tsx
import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

// Simulação de Autenticação (deve ser o mesmo hook ou contexto usado em 'router.ts')
// Em um projeto real, este hook viria de um Context Provider.
const useAuth = () => {
    // Para testar, mude para 'true' para ver o Dashboard
    const isAuthenticated = !!localStorage.getItem('user_token');
    return { isAuthenticated };
};

export const ProtectedRoute: React.FC = () => {
    const { isAuthenticated } = useAuth();

    if (!isAuthenticated) {
        // Redireciona usuários não autenticados para a página de Login
        console.log("Usuário não autenticado. Redirecionando para /login");
        return <Navigate to="/login" replace />;
    }

    // Se estiver autenticado, carrega o componente aninhado (Dashboard, Profile, etc.)
    return <Outlet />;
};