// src/pages/NotFoundPage.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div 
            style={{ 
                textAlign: 'center', 
                padding: '50px', 
                fontFamily: 'Arial, sans-serif' 
            }}
        >
            <h1 style={{ fontSize: '4rem', color: '#dc3545' }}>404</h1>
            <h2>Página Não Encontrada</h2>
            <p>A URL solicitada não existe.</p>
            <Link 
                to="/dashboard" 
                style={{ 
                    display: 'inline-block', 
                    marginTop: '20px', 
                    padding: '10px 15px', 
                    backgroundColor: '#007bff', 
                    color: 'white', 
                    textDecoration: 'none', 
                    borderRadius: '5px' 
                }}
            >
                Ir para o Dashboard
            </Link>
        </div>
    );
};

export default NotFoundPage;