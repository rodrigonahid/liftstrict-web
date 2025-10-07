// src/pages/RegisterPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
    const navigate = useNavigate();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        
        // Em um cenário real, você faria uma chamada API POST aqui
        // para o seu endpoint de cadastro.
        
        console.log("Tentativa de registro...");
        
        // Simulação de sucesso no Registro:
        // 1. Não há necessidade de um token aqui, pois o usuário ainda não está logado.
        // 2. Redireciona para a página de Login para que ele possa se autenticar.
        
        alert("Cadastro realizado com sucesso! Faça login para continuar.");
        navigate('/login', { replace: true });
    };

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
            <h2>Criar Conta</h2>
            <form onSubmit={handleRegister}>
                <input 
                    type="text" 
                    placeholder="Nome de Usuário" 
                    required 
                    style={inputStyle}
                />
                <input 
                    type="email" 
                    placeholder="E-mail" 
                    required 
                    style={inputStyle}
                />
                <input 
                    type="password" 
                    placeholder="Senha" 
                    required 
                    style={inputStyle}
                />
                <input 
                    type="password" 
                    placeholder="Confirmar Senha" 
                    required 
                    style={{ ...inputStyle, marginBottom: '20px' }} // Estilo ajustado aqui
                />
                
                <button 
                    type="submit"
                    style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', cursor: 'pointer' }}
                >
                    Registrar
                </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '15px' }}>
                Já tem uma conta? <a href="/login">Fazer Login</a>
            </p>
        </div>
    );
};

// Estilo auxiliar para campos de input
const inputStyle: React.CSSProperties = {
    display: 'block', 
    width: '100%', 
    padding: '10px', 
    marginBottom: '10px' 
};

export default RegisterPage;