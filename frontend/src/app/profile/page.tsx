"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Edit, Award, Book, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = "basic" | "badges" | "skills" | "certificates";

export default function ProfilePage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<Tab>("basic");

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-5xl mx-auto text-gray-200">
                {/* Profile Header */}
                <div className="flex flex-col items-center mb-12">
                    <div className="w-32 h-32 bg-pink-500 rounded-full flex items-center justify-center text-5xl font-bold text-white mb-4 border-4 border-gray-800 shadow-xl">
                        {user?.nickname?.[0] || "U"}
                    </div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        {user?.nickname || "User"} <span className="text-gray-400 text-xl font-normal">#{user?.id || "0000"}</span>
                    </h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-8 bg-gray-800/50 p-1 rounded-lg w-fit mx-auto">
                    <TabButton
                        active={activeTab === "basic"}
                        onClick={() => setActiveTab("basic")}
                        label="基本資料"
                    />
                    <TabButton
                        active={activeTab === "badges"}
                        onClick={() => setActiveTab("badges")}
                        label="道館徽章"
                    />
                    <TabButton
                        active={activeTab === "skills"}
                        onClick={() => setActiveTab("skills")}
                        label="技能評級"
                    />
                    <TabButton
                        active={activeTab === "certificates"}
                        onClick={() => setActiveTab("certificates")}
                        label="證書"
                    />
                </div>

                {/* Content Area */}
                <div className="bg-[#1e293b] rounded-xl p-8 border border-gray-700 min-h-[400px]">
                    {activeTab === "basic" && <BasicInfo user={user} />}
                    {activeTab === "badges" && <BadgesList />}
                    {activeTab === "skills" && <SkillsList />}
                    {activeTab === "certificates" && <CertificatesList />}
                </div>
            </div>
        </div>
    );
}

function TabButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "px-6 py-2 rounded-md text-sm font-medium transition-all",
                active
                    ? "bg-[#fbbf24] text-black shadow-lg"
                    : "text-gray-400 hover:text-white hover:bg-gray-700"
            )}
        >
            {label}
        </button>
    );
}

function BasicInfo({ user }: { user: any }) {
    return (
        <div>
            <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
                <h2 className="text-2xl font-bold text-[#fbbf24]">基本資料</h2>
                <button className="flex items-center gap-2 px-4 py-2 border border-[#fbbf24] text-[#fbbf24] rounded hover:bg-[#fbbf24]/10 transition text-sm">
                    <Edit className="w-4 h-4" />
                    編輯資料
                </button>
            </div>

            <div className="grid grid-cols-2 gap-y-8 gap-x-12">
                <InfoItem label="暱稱" value={user?.nickname || "未設定"} />
                <InfoItem label="職稱" value="尚未設定" />
                <InfoItem label="等級" value={user?.level?.toString() || "1"} />
                <InfoItem label="突破道館數" value="0" />
                <InfoItem label="Email" value={user?.email || "email@example.com"} />
                <InfoItem label="生日" value="尚未設定" />
                <InfoItem label="性別" value="尚未設定" />
                <InfoItem label="地區" value="尚未設定" />
                <InfoItem label="Github 連結" value="-" className="col-span-2" />
            </div>
        </div>
    );
}

function InfoItem({ label, value, className }: { label: string; value: string; className?: string }) {
    return (
        <div className={className}>
            <p className="text-gray-500 text-sm mb-1">{label}</p>
            <p className="text-white font-medium">{value}</p>
        </div>
    );
}

function BadgesList() {
    const badges = [
        { name: "雲端挑戰章", unlocked: true },
        { name: "問就是做徽章", unlocked: true },
        { name: "協同存異徽章", unlocked: true },
        { name: "表達開問徽章", unlocked: true },
        { name: "不再依賴徽章", unlocked: true },
        { name: "事件驅動徽章", unlocked: false },
        { name: "指令徽章", unlocked: false },
        { name: "狀態徽章", unlocked: false },
    ];

    return (
        <div>
            <h2 className="text-2xl font-bold text-[#fbbf24] mb-2">軟體設計模式精通之旅</h2>
            <div className="grid grid-cols-4 gap-6 mt-8">
                {badges.map((badge, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-3 p-4 bg-gray-800/50 rounded-lg border border-gray-700/50">
                        <div className={cn(
                            "w-16 h-16 rounded-full flex items-center justify-center border-2",
                            badge.unlocked ? "bg-blue-500/20 border-blue-500 text-blue-400" : "bg-gray-700/20 border-gray-600 text-gray-600"
                        )}>
                            <Award className="w-8 h-8" />
                        </div>
                        <span className={cn(
                            "text-xs px-3 py-1 rounded-full",
                            badge.unlocked ? "bg-[#fbbf24] text-black font-bold" : "bg-gray-700 text-gray-400"
                        )}>
                            {badge.name}
                        </span>
                    </div>
                ))}
                <div className="flex flex-col items-center justify-center py-12 text-center border-2 border-dashed border-gray-700 rounded-lg">
                    <div className="w-24 h-24 bg-gray-700/20 rounded-full flex items-center justify-center text-gray-500 mb-4">
                        <FileText className="w-12 h-12" />
                    </div>
                    <p className="text-gray-400 mb-6">取得所有徽章，就能獲得你的證書！</p>
                    <button className="px-6 py-2 bg-[#fbbf24] text-black rounded font-bold hover:bg-yellow-400 transition">
                        挑戰取得徽章
                    </button>
                </div>
            </div>
        </div>
    );
}

function SkillsList() {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-24 h-24 bg-gray-700/20 rounded-full flex items-center justify-center text-gray-500 mb-4">
                <Book className="w-12 h-12" />
            </div>
            <p className="text-gray-400 mb-4">技能評級功能即將推出</p>
        </div>
    );
}

function CertificatesList() {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="w-24 h-24 bg-gray-700/20 rounded-full flex items-center justify-center text-gray-500 mb-4">
                <FileText className="w-12 h-12" />
            </div>
            <p className="text-gray-400 mb-4">尚無證書</p>
            <p className="text-sm text-gray-500">完成課程挑戰即可獲得證書</p>
        </div>
    );
}
