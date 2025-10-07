// src/pages/DashboardPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    
    const handleLogout = () => {
        // Remove o token do localStorage
        localStorage.removeItem('user_token');
        
        // Redireciona para a página de login
        navigate('/login', { replace: true });
    };

    return (
        <div style={{ padding: '20px' }}>
            <h1>Bem-vindo ao Dashboard!</h1>
            <p>Este conteúdo é restrito e visível apenas para usuários autenticados.</p>
            <div style={{ marginTop: '30px' }}>
                <button 
                    onClick={handleLogout}
                    style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', cursor: 'pointer' }}
                >
                    Sair (Logout)
                </button>
            </div>
        </div>
    );
};

export default DashboardPage;