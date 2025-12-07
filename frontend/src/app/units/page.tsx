"use client";

import { useState, useEffect } from "react";
import { ChevronDown, PlayCircle, CheckCircle, Lock, Circle } from "lucide-react";
import { getUserCourses, getCourseById, getCourseProgress, Course, Chapter, Lesson, LessonProgress } from "@/services/api";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface CourseData {
    course: Course;
    chapters: Chapter[];
    progressMap: Map<number, LessonProgress>;
}

export default function UnitsPage() {
    const [coursesData, setCoursesData] = useState<CourseData[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedCourses, setExpandedCourses] = useState<Record<number, boolean>>({});

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            setLoading(true);
            // 1. Get all purchased courses
            const courses = await getUserCourses();

            // 2. For each course, get details (chapters/lessons) and progress
            const dataPromises = courses.map(async (course) => {
                try {
                    const [courseDetails, progressList] = await Promise.all([
                        getCourseById(course.id),
                        getCourseProgress(course.id)
                    ]);

                    // Create a map for easier progress lookup
                    const progressMap = new Map<number, LessonProgress>();
                    progressList.forEach(p => progressMap.set(p.lessonId, p));

                    return {
                        course,
                        chapters: courseDetails.chapters,
                        progressMap
                    };
                } catch (e) {
                    console.error(`Failed to fetch data for course ${course.id}`, e);
                    return null;
                }
            });

            const results = await Promise.all(dataPromises);
            const validResults = results.filter((r): r is CourseData => r !== null);

            setCoursesData(validResults);

            // Expand the first course by default
            if (validResults.length > 0) {
                setExpandedCourses({ [validResults[0].course.id]: true });
            }
        } catch (error) {
            console.error("Failed to fetch units data", error);
        } finally {
            setLoading(false);
        }
    };

    const toggleCourse = (courseId: number) => {
        setExpandedCourses(prev => ({
            ...prev,
            [courseId]: !prev[courseId]
        }));
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#0b1120] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#fbbf24]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-5xl mx-auto text-gray-200">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-white mb-2">所有單元索引</h1>
                    <p className="text-gray-400 text-sm">
                        檢視您所有課程的學習進度與單元狀態。
                    </p>
                </div>

                {/* Courses List */}
                <div className="space-y-8">
                    {coursesData.map(({ course, chapters, progressMap }) => (
                        <div key={course.id} className="bg-[#1e293b] border border-gray-700 rounded-lg overflow-hidden">
                            {/* Course Header */}
                            <button
                                onClick={() => toggleCourse(course.id)}
                                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-800/50 transition bg-gray-800/80"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
                                        {course.title.charAt(0)}
                                    </div>
                                    <div className="text-left">
                                        <h2 className="font-bold text-white text-lg">{course.title}</h2>
                                        <p className="text-xs text-gray-400">{chapters.length} 個章節</p>
                                    </div>
                                </div>
                                <ChevronDown className={cn("w-5 h-5 text-gray-400 transition-transform", expandedCourses[course.id] ? "transform rotate-180" : "")} />
                            </button>

                            {/* Chapters & Lessons */}
                            {expandedCourses[course.id] && (
                                <div className="border-t border-gray-700 bg-[#0f172a]/50">
                                    {chapters.map((chapter) => (
                                        <div key={chapter.id} className="border-b border-gray-800 last:border-0">
                                            <div className="px-6 py-3 bg-gray-900/50 text-sm font-semibold text-gray-400 uppercase tracking-wider">
                                                {chapter.title}
                                            </div>
                                            <div>
                                                {chapter.lessons.map((lesson) => {
                                                    const progress = progressMap.get(lesson.id);
                                                    const isCompleted = progress?.isCompleted || false;
                                                    const isStarted = (progress?.progressPercent || 0) > 0;
                                                    const isSubmitted = progress?.isSubmitted || false;

                                                    return (
                                                        <div key={lesson.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-800/30 transition border-b border-gray-800/50 last:border-0">
                                                            <div className="flex items-center gap-4">
                                                                <div className={cn(
                                                                    "w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",
                                                                    isCompleted ? "bg-green-500/20 text-green-500" :
                                                                        isStarted ? "bg-blue-500/20 text-blue-500" : "bg-gray-700/50 text-gray-500"
                                                                )}>
                                                                    {isCompleted ? <CheckCircle className="w-5 h-5" /> :
                                                                        isStarted ? <PlayCircle className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                                                                </div>
                                                                <div>
                                                                    <div className="text-gray-200 font-medium">{lesson.title}</div>
                                                                    <div className="flex items-center gap-2 mt-1">
                                                                        <span className={cn(
                                                                            "text-xs px-2 py-0.5 rounded border",
                                                                            isCompleted ? "border-green-500/30 text-green-400 bg-green-500/10" :
                                                                                isStarted ? "border-blue-500/30 text-blue-400 bg-blue-500/10" :
                                                                                    "border-gray-600 text-gray-500"
                                                                        )}>
                                                                            {isCompleted ? "已完成" : isStarted ? "進行中" : "未開始"}
                                                                        </span>
                                                                        {isCompleted && !isSubmitted && (
                                                                            <span className="text-xs font-bold text-green-400 animate-pulse ml-2">
                                                                                100% Get XP!!!
                                                                            </span>
                                                                        )}
                                                                        {isSubmitted && (
                                                                            <span className="text-xs px-2 py-0.5 rounded border border-yellow-500/30 text-yellow-400 bg-yellow-500/10">
                                                                                XP 已領取
                                                                            </span>
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <Link
                                                                href={`/courses/${course.id}/learn?lessonId=${lesson.id}`}
                                                                className="text-sm text-gray-500 hover:text-white hover:underline px-3 py-1"
                                                            >
                                                                前往學習 →
                                                            </Link>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                    {chapters.length === 0 && (
                                        <div className="p-8 text-center text-gray-500">
                                            尚無章節內容
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}

                    {coursesData.length === 0 && !loading && (
                        <div className="text-center py-12 bg-[#1e293b] rounded-lg border border-gray-700">
                            <p className="text-gray-400 mb-4">您尚未購買任何課程</p>
                            <Link href="/courses" className="px-6 py-2 bg-[#fbbf24] text-black font-bold rounded hover:bg-yellow-400 transition">
                                瀏覽課程
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
