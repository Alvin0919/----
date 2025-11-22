"use client";

import { Star, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const stages = [
    {
        id: 1,
        title: "行雲流水的設計底層思路",
        stars: 1,
        status: "locked"
    },
    {
        id: 2,
        title: "Christopher Alexander：設計模式",
        stars: 1,
        status: "locked"
    },
    {
        id: 3,
        title: "掌握「樣板方法」：最基礎的控制反轉",
        stars: 2,
        status: "locked"
    },
    {
        id: 4,
        title: "避開行為過度擴展：Big 2",
        stars: 2,
        status: "locked"
    }
];

export default function MapPage() {
    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-5xl mx-auto text-gray-200">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-3xl font-bold text-[#fbbf24] mb-2">軟體設計模式精通之旅</h1>
                    <p className="text-gray-400 text-sm">挑戰地圖</p>
                </div>

                {/* Stats Bar */}
                <div className="flex justify-between items-center bg-[#1e293b] border border-gray-700 rounded-lg px-8 py-4 mb-12 max-w-3xl mx-auto">
                    <div className="flex items-center gap-2 text-gray-300">
                        <span className="text-lg">🕒</span>
                        <span>0 days left</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                        <span className="text-lg">⭐</span>
                        <span>0/20 cleared</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                        <span className="text-lg">📈</span>
                        <span>0 XP</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="bg-[#1e293b] rounded-lg p-1 flex w-full max-w-md">
                        <button className="flex-1 py-2 text-center bg-[#fbbf24] text-black font-bold rounded-md text-sm">
                            主線
                        </button>
                        <button className="flex-1 py-2 text-center text-gray-400 hover:text-white transition text-sm">
                            支線
                        </button>
                    </div>
                </div>

                {/* Timeline / Path */}
                <div className="relative max-w-3xl mx-auto">
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-700" />

                    <div className="space-y-8">
                        <div className="relative pl-20">
                            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-sm">白段道館</span>
                            <div className="h-px bg-gray-700 w-full absolute top-1/2 left-0 -z-10"></div>
                        </div>

                        {stages.map((stage) => (
                            <div key={stage.id} className="relative pl-20 group">
                                {/* Node */}
                                <div className="absolute left-[26px] top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0f172a] border-2 border-gray-600 rounded-full flex items-center justify-center z-10 group-hover:border-[#fbbf24] transition">
                                    <Lock className="w-4 h-4 text-gray-500" />
                                    <span className="absolute -bottom-6 text-xs text-gray-500">{stage.id}</span>
                                </div>

                                {/* Card */}
                                <div className="bg-[#1e293b] border border-gray-700 rounded-lg p-4 flex items-center justify-between hover:border-[#fbbf24] transition cursor-pointer">
                                    <span className="text-gray-300 font-medium">{stage.title}</span>
                                    <div className="flex gap-1">
                                        {Array.from({ length: stage.stars }).map((_, i) => (
                                            <Star key={i} className="w-4 h-4 text-[#fbbf24] fill-[#fbbf24]" />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
