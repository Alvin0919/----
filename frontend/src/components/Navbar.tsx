"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { Bell, ChevronDown, LogOut, User, Settings, BookOpen, Trophy } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
    const { user, logout, refreshUser } = useAuth();
    const [notifications] = useState([
        { id: 1, text: "Nice - that's all for now.", read: false }
    ]);

    useEffect(() => {
        refreshUser();
    }, [refreshUser]);

    return (
        <nav className="h-16 bg-[#0f172a] border-b border-gray-800 flex items-center justify-between px-6 fixed top-0 right-0 left-64 z-30">
            {/* Left: Course Selector */}
            <div className="relative group">
                <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded text-gray-200 text-sm hover:bg-gray-700 transition">
                    <span>軟體設計模式精通之旅</span>
                    <ChevronDown className="w-4 h-4" />
                </button>

                {/* Course Dropdown */}
                <div className="absolute top-full left-0 mt-2 w-64 bg-[#1e293b] border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-left">
                    <div className="p-2">
                        <div className="px-3 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Current Course
                        </div>
                        <Link href="/courses/1" className="block px-3 py-2 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-md transition-colors">
                            軟體設計模式精通之旅
                        </Link>
                        <div className="my-1 border-t border-gray-700/50"></div>
                        <Link href="/courses" className="block px-3 py-2 text-sm text-blue-400 hover:bg-gray-700/50 hover:text-blue-300 rounded-md transition-colors">
                            View All Courses
                        </Link>
                    </div>
                </div>
            </div>

            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-6">
                <Link
                    href="/challenges"
                    className="px-4 py-1.5 border border-blue-500 text-blue-400 rounded text-sm hover:bg-blue-500/10 transition flex items-center gap-2"
                >
                    <Trophy className="w-4 h-4" />
                    前往挑戰
                </Link>

                {/* Notifications */}
                <div className="relative group">
                    <button className="p-2 text-gray-400 hover:text-white transition relative">
                        <Bell className="w-5 h-5" />
                        {notifications.some(n => !n.read) && (
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    <div className="absolute top-full right-0 mt-2 w-80 bg-[#1e293b] border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                        <div className="p-4 border-b border-gray-700/50 flex justify-between items-center">
                            <h3 className="font-semibold text-white">Notifications</h3>
                            <span className="text-xs text-gray-500">Mark all as read</span>
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                            {notifications.length > 0 ? (
                                notifications.map(notification => (
                                    <div key={notification.id} className="p-4 hover:bg-gray-700/30 border-b border-gray-700/30 last:border-0 transition-colors cursor-pointer">
                                        <div className="flex gap-3">
                                            <div className="mt-1 w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                                            <p className="text-sm text-gray-300">{notification.text}</p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-gray-500 text-sm">
                                    No new notifications
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {user ? (
                    <div className="relative group pl-4 border-l border-gray-700">
                        <button className="flex items-center gap-3 outline-none">
                            <div className="w-8 h-8 bg-gradient-to-br from-pink-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg shadow-pink-500/20 ring-2 ring-transparent group-hover:ring-pink-500/50 transition-all">
                                {user.nickname?.[0] || "U"}
                            </div>
                        </button>

                        {/* Profile Dropdown */}
                        <div className="absolute top-full right-0 mt-2 w-56 bg-[#1e293b] border border-gray-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right">
                            <div className="p-4 border-b border-gray-700/50">
                                <p className="font-semibold text-white">{user.nickname}</p>
                                <p className="text-xs text-gray-500 mt-1">Lv. {user.level || 1} • {user.exp || 0}/{((user.level || 1) + 1) * 100} XP</p>
                                {/* XP Bar */}
                                <div className="mt-2 h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                                        style={{ width: `${((user.exp || 0) / (((user.level || 1) + 1) * 100)) * 100}%` }}
                                    ></div>
                                </div>
                            </div>

                            <Link
                                href="/my-courses"
                                className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-700 hover:text-white flex items-center gap-2"
                            >
                                <BookOpen className="w-4 h-4" />
                                My Courses
                            </Link>

                            <div className="p-2">
                                <Link href="/profile" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-md transition-colors">
                                    <User className="w-4 h-4" />
                                    Profile
                                </Link>
                                <Link href="/settings" className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-gray-700/50 hover:text-white rounded-md transition-colors">
                                    <Settings className="w-4 h-4" />
                                    Settings
                                </Link>
                                <div className="my-1 border-t border-gray-700/50"></div>
                                <button
                                    onClick={logout}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                                >
                                    <LogOut className="w-4 h-4" />
                                    Sign Out
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
                            Log In
                        </Link>
                        <Link
                            href="/register"
                            className="bg-[#fbbf24] text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-500/20 transition-all transform hover:-translate-y-0.5"
                        >
                            Join for Free
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
