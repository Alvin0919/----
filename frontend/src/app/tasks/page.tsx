"use client";

import { Clock, Gift, Lock, CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const missions = [
    {
        id: 1,
        title: "新手任務一",
        condition: "無",
        deadline: "21 天",
        reward: "500 經驗值",
        status: "active", // active, locked, completed
        type: "newbie"
    },
    {
        id: 2,
        title: "新手任務二",
        condition: "完成新手任務一",
        deadline: "30 天",
        reward: "延長期限 30 天",
        status: "locked",
        type: "newbie"
    },
    {
        id: 3,
        title: "白段任務一",
        condition: "通過難關 1",
        deadline: "30 天",
        reward: "延長期限 30 天",
        status: "locked",
        type: "white"
    },
    {
        id: 4,
        title: "白段任務二",
        condition: "獲得徽章 3",
        deadline: "30 天",
        reward: "延長期限 30 天",
        status: "locked",
        type: "white"
    },
    {
        id: 5,
        title: "白段任務三",
        condition: "獲得徽章 4",
        deadline: "30 天",
        reward: "延長期限 90 天",
        status: "locked",
        type: "white"
    },
    {
        id: 6,
        title: "黑段任務一",
        condition: "完成白段任務三",
        deadline: "30 天",
        reward: "延長期限 30 天",
        status: "locked",
        type: "black"
    },
];

export default function TasksPage() {
    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-6xl mx-auto text-gray-200">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-6">獎勵任務</h1>

                    {/* Filter Tabs */}
                    <div className="flex bg-[#1e293b] rounded-lg p-1 w-full max-w-2xl">
                        <button className="flex-1 py-2 text-center bg-[#fbbf24] text-black font-bold rounded-md text-sm">
                            可接任務
                        </button>
                        <button className="flex-1 py-2 text-center text-gray-400 hover:text-white transition text-sm">
                            執行中的任務
                        </button>
                        <button className="flex-1 py-2 text-center text-gray-400 hover:text-white transition text-sm">
                            過去的任務
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {missions.map((mission) => (
                        <MissionCard key={mission.id} mission={mission} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function MissionCard({ mission }: { mission: any }) {
    return (
        <div className="bg-[#1e293b] border border-gray-700 rounded-xl p-6 flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center gap-2 text-white font-bold text-lg">
                <span className="text-gray-400">✎</span>
                {mission.title}
            </div>

            {/* Details */}
            <div className="space-y-2 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                    <span className="text-gray-500">開啟條件：</span>
                    <span className="bg-gray-700 px-2 py-0.5 rounded text-xs text-gray-300">
                        {mission.condition}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>時限：{mission.deadline}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Gift className="w-4 h-4" />
                    <span>獎勵：{mission.reward}</span>
                </div>
            </div>

            {/* Action Button */}
            <button
                disabled={mission.status === "locked"}
                className={cn(
                    "w-full py-2 rounded font-bold text-sm mt-2 transition-colors",
                    mission.status === "active"
                        ? "bg-[#fbbf24] text-black hover:bg-yellow-400"
                        : "bg-[#334155] text-gray-500 cursor-not-allowed"
                )}
            >
                {mission.status === "active" ? "接受任務" : "尚未達成開啟條件"}
            </button>
        </div>
    );
}
