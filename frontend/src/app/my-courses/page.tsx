"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getUserCourses, Course } from "@/services/api";
import { BookOpen, ArrowRight, Clock } from "lucide-react";

export default function MyCoursesPage() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Backend already returns purchased courses only
                const purchasedCourses = await getUserCourses();
                setCourses(purchasedCourses);
            } catch (error) {
                console.error("Failed to fetch courses:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-white">
                Loading...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-8">我的課程</h1>

                {courses.length === 0 ? (
                    <div className="bg-[#1e293b] rounded-xl p-12 text-center border border-gray-700">
                        <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6">
                            <BookOpen className="w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-xl font-bold text-white mb-2">尚無課程</h2>
                        <p className="text-gray-400 mb-8">開始探索並購買課程吧！</p>
                        <Link
                            href="/courses"
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                        >
                            瀏覽課程
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <div
                                key={course.id}
                                className="bg-[#1e293b] rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all group"
                            >
                                <div className="relative h-48 bg-gray-800">
                                    {course.imageUrl ? (
                                        <img
                                            src={course.imageUrl}
                                            alt={course.title}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-600">
                                            <BookOpen className="w-12 h-12" />
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <Link
                                            href={`/courses/${course.id}`}
                                            className="bg-white text-black px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform"
                                        >
                                            繼續學習
                                        </Link>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-white mb-2">
                                        {course.title}
                                    </h3>
                                    <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                                        {course.description}
                                    </p>
                                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-700">
                                        <div className="flex items-center gap-2 text-sm text-gray-400">
                                            <Clock className="w-4 h-4" />
                                            <span>進行中</span>
                                        </div>
                                        <Link
                                            href={`/courses/${course.id}`}
                                            className="text-blue-400 hover:text-blue-300 text-sm font-bold flex items-center gap-1"
                                        >
                                            前往課程 <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
