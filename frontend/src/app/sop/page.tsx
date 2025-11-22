"use client";

import { Book, FileText, Search } from "lucide-react";

export default function SOPPage() {
    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-6xl mx-auto text-gray-200">
                {/* Header */}
                <div className="flex flex-col gap-4 mb-8">
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Book className="w-8 h-8 text-[#fbbf24]" />
                        SOP 寶典
                    </h1>
                    <p className="text-gray-400">
                        這裡收錄了所有軟體開發相關的標準作業程序 (Standard Operating Procedures)，助你建立良好的開發習慣。
                    </p>
                </div>

                {/* Search Bar */}
                <div className="relative mb-8">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                        type="text"
                        placeholder="搜尋 SOP..."
                        className="w-full bg-[#1e293b] border border-gray-700 rounded-lg py-3 pl-12 pr-4 text-white focus:outline-none focus:border-[#fbbf24] transition"
                    />
                </div>

                {/* SOP Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <SOPCard
                        title="Git Commit 規範"
                        description="如何撰寫清晰、規範的 Git Commit Message，讓團隊協作更順暢。"
                        category="版本控制"
                    />
                    <SOPCard
                        title="Code Review 指南"
                        description="進行程式碼審查時應注意的重點，以及如何給予建設性的回饋。"
                        category="團隊協作"
                    />
                    <SOPCard
                        title="RESTful API 設計"
                        description="設計優良 RESTful API 的最佳實踐與命名規範。"
                        category="後端開發"
                    />
                    <SOPCard
                        title="React Component 結構"
                        description="如何組織 React 專案結構與元件拆分原則。"
                        category="前端開發"
                    />
                    <SOPCard
                        title="單元測試 (Unit Test)"
                        description="撰寫高品質單元測試的原則與技巧 (FIRST 原則)。"
                        category="測試"
                    />
                    <SOPCard
                        title="CI/CD 流程"
                        description="持續整合與持續部署的流程介紹與設定範例。"
                        category="DevOps"
                    />
                </div>
            </div>
        </div>
    );
}

function SOPCard({ title, description, category }: { title: string; description: string; category: string }) {
    return (
        <div className="bg-[#1e293b] border border-gray-700 rounded-xl p-6 hover:border-[#fbbf24] transition cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 group-hover:bg-[#fbbf24]/10 group-hover:text-[#fbbf24] transition">
                    <FileText className="w-6 h-6" />
                </div>
                <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
                    {category}
                </span>
            </div>
            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#fbbf24] transition">{title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                {description}
            </p>
        </div>
    );
}
