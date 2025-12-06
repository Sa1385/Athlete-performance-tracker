import React, { createContext, useState, useEffect, ReactNode } from 'react';
import api from '../api/axios';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
    login: (token: string, user: User) => void;
    logout: () => void;
    checkAuth: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AuthState>({
        user: null,
        token: localStorage.getItem('token'),
        isAuthenticated: false,
        isLoading: true,
    });

    const login = (token: string, user: User) => {
        localStorage.setItem('token', token);
        setState({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
        });
    };

    const logout = () => {
        localStorage.removeItem('token');
        setState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
        });
    };

    const checkAuth = async () => {
        const token = localStorage.getItem('token');
        if (!token) {
            setState({
                user: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
            });
            return;
        }

        try {
            const { data } = await api.get('/auth/me');
            setState({
                user: data,
                token,
                isAuthenticated: true,
                isLoading: false,
            });
        } catch (error) {
            console.error('Auth check failed:', error);
            localStorage.removeItem('token');
            setState({
                user: null,
                token: null,
                isAuthenticated: false,
                isLoading: false,
            });
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    // Debug log
    console.log('AuthProvider state:', state);

    return (
        <AuthContext.Provider value={{ ...state, login, logout, checkAuth }}>
            {children}
        </AuthContext.Provider>
    );
};
