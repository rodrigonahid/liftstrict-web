// src/pages/LoginPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Simulação de sucesso no Login:
        // 1. Armazena um token fictício
        localStorage.setItem('user_token', 'abc-123-token-fake');
        
        // 2. Redireciona para a rota protegida
        navigate('/dashboard', { replace: true });
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input 
                    type="email" 
                    placeholder="E-mail" 
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
                />
                <input 
                    type="password" 
                    placeholder="Senha" 
                    required 
                    style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '20px' }}
                />
                <button 
                    type="submit"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}
                >
                    Entrar
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '15px' }}>
                Não tem conta? <a href="/register">Cadastre-se</a>
            </p>
        </div>
    );
};

export default LoginPage;