"use client";

import { Trophy } from "lucide-react";
import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { getSemesterLeaderboard, getWeeklyLeaderboard, LeaderboardEntry } from "@/services/api";

export default function LeaderboardPage() {
    const { user, refreshUser } = useAuth();
    const [activeTab, setActiveTab] = useState<"semester" | "weekly">("semester");
    const [leaderboardData, setLeaderboardData] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                if (activeTab === "semester") {
                    const data = await getSemesterLeaderboard();
                    setLeaderboardData(data);
                } else {
                    const data = await getWeeklyLeaderboard();
                    setLeaderboardData(data);
                }
            } catch (error) {
                console.error("Failed to fetch leaderboard:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [activeTab]);

    // Check if user is in the top list
    const userEntry = leaderboardData.find(item => item.name === user?.nickname);
    const showStickyFooter = user && !userEntry;

    // Sync user data if leaderboard shows higher XP (self-correction)
    useEffect(() => {
        if (userEntry && user) {
            const leaderboardScore = userEntry.score;
            const localScore = activeTab === "semester" ? user.exp : (user.weeklyExp || 0);

            if (leaderboardScore > localScore) {
                console.log("Syncing user data from leaderboard...");
                refreshUser();
            }
        }
    }, [userEntry, user, activeTab, refreshUser]);

    // Calculate user's rank and score based on the active tab
    // For Semester, we use user's total XP. For Weekly, we use weeklyExp if available
    const userScore = activeTab === "semester" ? (user?.exp || 0) : (user?.weeklyExp || 0);
    const userRank = "--"; // Placeholder for rank calculation

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-5xl mx-auto text-gray-200">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 bg-[#fbbf24] rounded-lg text-black">
                        <Trophy className="w-8 h-8" />
                    </div>
                    <h1 className="text-3xl font-bold text-white">排行榜</h1>
                </div>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    <button
                        onClick={() => setActiveTab("semester")}
                        className={`px-6 py-2 rounded-t-lg font-bold text-sm transition-colors ${activeTab === "semester"
                            ? "bg-[#fbbf24] text-black"
                            : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                            }`}
                    >
                        學期排行榜
                    </button>
                    <button
                        onClick={() => setActiveTab("weekly")}
                        className={`px-6 py-2 rounded-t-lg font-bold text-sm transition-colors ${activeTab === "weekly"
                            ? "bg-[#fbbf24] text-black"
                            : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                            }`}
                    >
                        本週榮譽
                    </button>
                </div>

                {/* Leaderboard Table */}
                <div className="bg-[#1e293b] rounded-b-xl rounded-tr-xl border border-gray-700 overflow-hidden">
                    {/* Table Header */}
                    <div className="grid grid-cols-12 gap-4 p-4 border-b border-gray-700 text-gray-400 text-sm font-medium">
                        <div className="col-span-2 text-center">排名</div>
                        <div className="col-span-6">學員</div>
                        <div className="col-span-2 text-center">等級</div>
                        <div className="col-span-2 text-right">積分</div>
                    </div>

                    {/* List Items */}
                    <div className="divide-y divide-gray-700">
                        {loading ? (
                            <div className="p-8 text-center text-gray-500">Loading...</div>
                        ) : (
                            leaderboardData.map((item) => {
                                const isCurrentUser = item.name === user?.nickname;
                                return (
                                    <div key={item.rank} className={`grid grid-cols-12 gap-4 p-4 items-center transition ${isCurrentUser ? "bg-blue-900/20 border-l-4 border-blue-500" : "hover:bg-gray-800/50"}`}>
                                        <div className="col-span-2 text-center font-bold text-2xl text-gray-500">
                                            {item.rank}
                                        </div>
                                        <div className="col-span-6 flex items-center gap-4">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${isCurrentUser ? "bg-pink-600" : "bg-gray-700"}`}>
                                                {item.avatar}
                                            </div>
                                            <div>
                                                <p className={`font-bold ${isCurrentUser ? "text-blue-400" : "text-white"}`}>{item.name} {isCurrentUser && "(You)"}</p>
                                                <p className="text-xs text-gray-500">{item.title}</p>
                                            </div>
                                        </div>
                                        <div className="col-span-2 text-center">
                                            <span className="bg-gray-700 text-white text-xs px-2 py-1 rounded">
                                                Lv.{item.level}
                                            </span>
                                        </div>
                                        <div className="col-span-2 text-right font-mono text-[#fbbf24] font-bold text-lg">
                                            {item.score}
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* User Rank (Sticky Bottom) - Only show if not in top list */}
                    {showStickyFooter && (
                        <div className="bg-blue-900/30 border-t border-blue-800 p-4 grid grid-cols-12 gap-4 items-center">
                            <div className="col-span-2 text-center font-bold text-xl text-white">
                                {userRank}
                            </div>
                            <div className="col-span-6 flex items-center gap-4">
                                <div className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center text-white font-bold">
                                    {user?.nickname?.[0] || "U"}
                                </div>
                                <div>
                                    <p className="text-white font-bold">{user?.nickname}</p>
                                    <p className="text-xs text-gray-400">初級工程師</p>
                                </div>
                            </div>
                            <div className="col-span-2 text-center">
                                <span className="bg-gray-700 text-white text-xs px-2 py-1 rounded">
                                    Lv.{user?.level || 1}
                                </span>
                            </div>
                            <div className="col-span-2 text-right font-mono text-white font-bold text-lg">
                                {userScore}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
