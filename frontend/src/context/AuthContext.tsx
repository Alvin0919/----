"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface User {
    id: number;
    email: string;
    nickname: string;
    level: number;
    exp: number;
    weeklyExp?: number;
}

interface AuthContextType {
    user: User | null;
    token: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (email: string, password: string, nickname: string) => Promise<void>;
    logout: () => void;
    refreshUser: () => Promise<void>;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Load from localStorage on mount
        const storedToken = localStorage.getItem("token");
        const storedUser = localStorage.getItem("user");

        if (storedToken && storedUser) {
            setToken(storedToken);
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, password: string) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
            throw new Error("Login failed");
        }

        const data = await res.json();
        const newUser = {
            id: data.id,
            email: data.email,
            nickname: data.nickname,
            level: data.level,
            exp: data.exp,
            weeklyExp: data.weeklyExp || 0,
        };

        // Clear all localStorage before setting new user data
        localStorage.clear();

        setToken(data.token);
        setUser(newUser);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(newUser));
    };

    const register = async (email: string, password: string, nickname: string) => {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}/api/auth/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, nickname }),
        });

        if (!res.ok) {
            throw new Error("Registration failed");
        }

        const data = await res.json();
        const newUser = {
            id: data.id,
            email: data.email,
            nickname: data.nickname,
            level: data.level,
            exp: data.exp,
            weeklyExp: data.weeklyExp || 0,
        };

        // Clear all localStorage before setting new user data
        localStorage.clear();

        setToken(data.token);
        setUser(newUser);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(newUser));
    };

    const refreshUser = async () => {
        if (!token) return;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"}/api/auth/me`, {
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json"
                },
            });

            if (res.ok) {
                const data = await res.json();
                const updatedUser = {
                    id: data.id,
                    email: data.email,
                    nickname: data.nickname,
                    level: data.level,
                    exp: data.exp,
                    weeklyExp: data.weeklyExp || 0,
                };
                setUser(updatedUser);
                localStorage.setItem("user", JSON.stringify(updatedUser));
            }
        } catch (error) {
            console.error("Failed to refresh user data:", error);
        }
    };

    const logout = () => {
        setToken(null);
        setUser(null);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        // Force a full page reload to ensure all state is cleared
        window.location.href = "/login";
    };

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, refreshUser, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
