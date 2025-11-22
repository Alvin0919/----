"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    Home,
    BookOpen,
    User,
    Trophy,
    Medal,
    Map,
    FileText,
    LayoutGrid,
    ScrollText
} from "lucide-react";

const menuItems = [
    { icon: Home, label: "首頁", href: "/" },
    { icon: BookOpen, label: "課程", href: "/courses" },
    { icon: User, label: "個人檔案", href: "/profile" },
];

const gameItems = [
    { icon: Trophy, label: "排行榜", href: "/leaderboard" },
    { icon: Medal, label: "專屬任務", href: "/tasks" },
    { icon: Map, label: "挑戰地圖", href: "/map" },
];

const resourceItems = [
    { icon: LayoutGrid, label: "所有單元", href: "/units" },
    { icon: FileText, label: "挑戰題庫", href: "/challenges" },
    { icon: ScrollText, label: "SOP 寶典", href: "/sop" },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 bg-[#0f172a] text-gray-300 flex flex-col h-screen fixed left-0 top-0 border-r border-gray-800 z-40">
            {/* Logo Area */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex-shrink-0"></div>
                <div>
                    <h1 className="text-white font-bold text-sm leading-tight">水球軟體學院</h1>
                    <p className="text-xs text-gray-400">WATERBALLSA.TW</p>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
                {/* Main Menu */}
                <div className="space-y-1">
                    {menuItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-colors",
                                pathname === item.href
                                    ? "bg-[#fbbf24] text-black"
                                    : "hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="h-px bg-gray-800 mx-2" />

                {/* Game Menu */}
                <div className="space-y-1">
                    {gameItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-colors",
                                pathname === item.href
                                    ? "bg-[#fbbf24] text-black"
                                    : "hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="h-px bg-gray-800 mx-2" />

                {/* Resource Menu */}
                <div className="space-y-1">
                    {resourceItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-full text-sm font-medium transition-colors",
                                pathname === item.href
                                    ? "bg-[#fbbf24] text-black"
                                    : "hover:bg-gray-800 hover:text-white"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
