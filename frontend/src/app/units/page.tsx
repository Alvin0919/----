"use client";

import { ChevronDown, PlayCircle, CheckCircle, Lock } from "lucide-react";

const units = [
    {
        id: "0",
        title: "副本零：冒險者指引",
        lessons: [
            { title: "課程介紹 & 試聽", duration: "19 部影片", time: "大量試看" }
        ]
    },
    {
        id: "1",
        title: "副本一：行雲流水的設計底層思路",
        lessons: [
            { title: "1-1 什麼是軟體設計？", duration: "10:00", status: "locked" },
            { title: "1-2 內聚力與耦合力", duration: "15:30", status: "locked" }
        ]
    },
    {
        id: "2",
        title: "副本二：Christopher Alexander 設計模式",
        lessons: [
            { title: "2-1 模式的起源", duration: "12:00", status: "locked" }
        ]
    }
];

export default function UnitsPage() {
    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-5xl mx-auto text-gray-200">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">軟體設計模式精通之旅</h1>
                    <p className="text-gray-400 text-sm">
                        「用一趟旅程的時間，成為硬核的 Coding 高手」— 精通一套最高效率的 OOAD 思路。
                    </p>
                    <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                        這門課帶你從軟體抽象思維出發，通過將「無形變有形」來掌握高效率的迭代式設計思路，並以 Christopher Alexander 更細膩的思路來解析設計模式。
                        並透過由淺入深的題目及線上 Code Review 服務，使你一路從觀念通達，用數月的時間，就能掌握七年的進階軟體架構設計能力，最後透過二大板塊框架的實戰，使你能夠對複雜邏輯分析、設計及開發出任何複雜框架，成為軟體設計的佼佼者。
                    </p>

                    <div className="flex items-center gap-4 mt-4 text-xs text-gray-400">
                        <div className="flex items-center gap-1">
                            <PlayCircle className="w-4 h-4" />
                            49 部影片
                        </div>
                        <div className="flex items-center gap-1">
                            <ClockIcon />
                            大量實戰題
                        </div>
                    </div>

                    <div className="flex gap-4 mt-6">
                        <button className="px-6 py-2 bg-[#fbbf24] text-black font-bold rounded hover:bg-yellow-400 transition">
                            立即加入課程
                        </button>
                        <button className="px-6 py-2 border border-[#fbbf24] text-[#fbbf24] font-bold rounded hover:bg-[#fbbf24]/10 transition">
                            預約 1v1 諮詢
                        </button>
                    </div>
                </div>

                {/* Accordion List */}
                <div className="space-y-4">
                    {units.map((unit) => (
                        <div key={unit.id} className="bg-[#1e293b] border border-gray-700 rounded-lg overflow-hidden">
                            <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-800/50 transition">
                                <span className="font-bold text-white text-lg">{unit.title}</span>
                                <ChevronDown className="w-5 h-5 text-gray-400" />
                            </button>
                            {/* Expanded Content (Simplified for UI demo, always showing first item expanded logic could be added) */}
                            {unit.id === "0" && (
                                <div className="border-t border-gray-700 bg-[#0f172a]/50">
                                    {unit.lessons.map((lesson, idx) => (
                                        <div key={idx} className="px-6 py-3 flex items-center justify-between border-b border-gray-800 last:border-0 hover:bg-gray-800/30 cursor-pointer">
                                            <div className="flex items-center gap-3">
                                                <PlayCircle className="w-5 h-5 text-gray-500" />
                                                <span className="text-gray-300">{lesson.title}</span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span>{lesson.duration}</span>
                                                {(lesson as any).time && (
                                                    <span className="bg-blue-900/30 text-blue-400 px-2 py-0.5 rounded text-xs border border-blue-800">
                                                        {(lesson as any).time}
                                                    </span>
                                                )}
                                                {(lesson as any).status === "locked" && (
                                                    <Lock className="w-4 h-4 text-gray-600" />
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ClockIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
        </svg>
    );
}
