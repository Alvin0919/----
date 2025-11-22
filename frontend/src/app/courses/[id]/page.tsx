"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { CourseWithLessons, getCourseById, getCourseProgress, LessonProgress } from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import { PlayCircle, Lock, CheckCircle, Clock, Award, ChevronDown, ChevronUp, FileText, Trophy } from "lucide-react";
import { Chapter, Lesson } from "@/services/api";

export default function CourseDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [course, setCourse] = useState<CourseWithLessons | null>(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const [isPurchased, setIsPurchased] = useState(false);
    const [purchasing, setPurchasing] = useState(false);
    const [progressMap, setProgressMap] = useState<Map<number, LessonProgress>>(new Map());

    useEffect(() => {
        if (params.id) {
            const courseId = Number(params.id);

            // Fetch course details
            getCourseById(courseId)
                .then(async (data) => {
                    setCourse(data);
                    // Use the hasPurchased field from the backend response
                    if (data.hasPurchased) {
                        setIsPurchased(true);

                        // Fetch progress for purchased courses
                        try {
                            const progressData = await getCourseProgress(courseId);
                            const pMap = new Map<number, LessonProgress>();
                            progressData.forEach(p => pMap.set(p.lessonId, p));
                            setProgressMap(pMap);
                        } catch (error) {
                            console.error("Failed to fetch progress:", error);
                        }
                    }
                })
                .catch((error) => {
                    console.error("Failed to fetch course:", error);
                    setCourse(null);
                })
                .finally(() => setLoading(false));
        }
    }, [params.id]);

    const handlePurchase = () => {
        if (!user) {
            // Redirect to login if not authenticated
            window.location.href = "/login";
            return;
        }

        if (course) {
            // Redirect to purchase confirmation page
            router.push(`/courses/${course.id}/purchase`);
        }
    };

    if (loading) return (
        <div className="flex min-h-[50vh] items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        </div>
    );

    if (!course) return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4">
            <h2 className="text-2xl font-bold text-slate-800">Course not found</h2>
            <Link href="/courses" className="text-blue-600 hover:underline">Back to Courses</Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0b1120] pb-20">
            {/* Header Section */}
            <div className="bg-[#0b1120] py-16 text-white border-b border-slate-800">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        <div className="mb-4 inline-flex items-center rounded-full bg-blue-500/20 px-3 py-1 text-sm font-medium text-blue-300 backdrop-blur-sm border border-blue-500/30">
                            <Award className="mr-2 h-4 w-4" />
                            Professional Certificate
                        </div>
                        <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">{course.title}</h1>
                        <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">{course.description}</p>

                        <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-400">
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>12 Hours of Content</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Award className="h-4 w-4" />
                                <span>Certificate of Completion</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto -mt-8 px-4">
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Main Content */}
                    <div className={isPurchased ? "lg:col-span-3" : "lg:col-span-2"}>
                        <div className="rounded-2xl bg-[#1e293b] p-8 shadow-sm border border-slate-800">
                            <h2 className="mb-6 text-2xl font-bold text-white">Course Content</h2>
                            <div className="space-y-4">
                                {course.chapters && course.chapters.length > 0 ? (
                                    course.chapters.map((chapter) => (
                                        <ChapterAccordion
                                            key={chapter.id}
                                            chapter={chapter}
                                            isPurchased={isPurchased}
                                            courseId={course.id}
                                            progressMap={progressMap}
                                        />
                                    ))
                                ) : (
                                    // Fallback for courses without chapters (if any)
                                    course.lessons.map((lesson, index) => (
                                        <LessonItem
                                            key={lesson.id}
                                            lesson={lesson}
                                            index={index}
                                            isPurchased={isPurchased}
                                            courseId={course.id}
                                            progress={progressMap.get(lesson.id)}
                                        />
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / CTA */}
                    {!isPurchased && (
                        <div className="lg:col-span-1">
                            <div className="sticky top-24 rounded-2xl border border-slate-800 bg-[#1e293b] p-6 shadow-lg shadow-slate-900/50">
                                <div className="mb-6">
                                    <span className="text-sm text-slate-400 font-medium">Total Price</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-4xl font-bold text-white">NT$ {course.price}</span>
                                        <span className="text-lg text-slate-500 line-through">NT$ {Math.round(course.price * 1.5)}</span>
                                    </div>
                                </div>

                                {user ? (
                                    <button
                                        onClick={handlePurchase}
                                        disabled={purchasing}
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-center font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {purchasing ? "Processing..." : "Buy Now"}
                                    </button>
                                ) : (
                                    <Link
                                        href="/login"
                                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-center font-bold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20"
                                    >
                                        Login to Purchase
                                    </Link>
                                )}

                                <div className="mt-6 space-y-3 border-t border-slate-800 pt-6">
                                    <div className="flex items-center gap-3 text-sm text-slate-400">
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                        <span>Full lifetime access</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-slate-400">
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                        <span>Access on mobile and TV</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-slate-400">
                                        <CheckCircle className="h-5 w-5 text-green-500" />
                                        <span>Certificate of completion</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function ChapterAccordion({ chapter, isPurchased, courseId, progressMap }: { chapter: Chapter; isPurchased: boolean; courseId: number; progressMap: Map<number, LessonProgress> }) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="rounded-xl border border-slate-700 bg-slate-800/50 overflow-hidden">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex w-full items-center justify-between bg-slate-800/80 px-6 py-4 text-left transition-colors hover:bg-slate-800"
            >
                <div>
                    <h3 className="font-bold text-slate-200">{chapter.title}</h3>
                    <p className="text-sm text-slate-400">{chapter.description}</p>
                </div>
                {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
            </button>

            {isOpen && (
                <div className="divide-y divide-slate-700/50">
                    {chapter.lessons.map((lesson, index) => (
                        <LessonItem
                            key={lesson.id}
                            lesson={lesson}
                            index={index}
                            isPurchased={isPurchased}
                            courseId={courseId}
                            progress={progressMap.get(lesson.id)}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function LessonItem({ lesson, index, isPurchased, courseId, progress }: { lesson: Lesson; index: number; isPurchased: boolean; courseId: number; progress?: LessonProgress }) {
    const canAccess = lesson.isTrial || isPurchased;
    const isCompleted = progress?.isCompleted;

    return (
        <div className={`flex items-center justify-between p-4 transition-colors ${canAccess ? "hover:bg-slate-700/50" : "opacity-50 bg-slate-900/20"
            }`}>
            <div className="flex items-center gap-4">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${canAccess ? "bg-blue-500/20 text-blue-400" : "bg-slate-700 text-slate-500"
                    }`}>
                    {index + 1}
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        {lesson.contentType === 'video' ? (
                            <PlayCircle className="h-4 w-4 text-blue-400" />
                        ) : (
                            <FileText className="h-4 w-4 text-green-400" />
                        )}
                        <h4 className={`font-medium ${canAccess ? "text-slate-200" : "text-slate-500"}`}>
                            {lesson.title}
                        </h4>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                        {lesson.isTrial && (
                            <span className="inline-block rounded bg-green-500/20 px-2 py-0.5 text-[10px] font-bold text-green-400 uppercase tracking-wide">
                                Free Preview
                            </span>
                        )}
                        {isPurchased && progress && progress.progressPercent > 0 && (
                            <>
                                {!isCompleted ? (
                                    <span className="text-[10px] text-blue-400">
                                        {progress.progressPercent}% watched
                                    </span>
                                ) : !progress.isSubmitted ? (
                                    <span className="text-[10px] font-bold text-green-400 animate-pulse">
                                        100% Get XP!!!
                                    </span>
                                ) : (
                                    <span className="text-[10px] text-yellow-500 flex items-center gap-1">
                                        <Trophy className="w-3 h-3" /> XP Claimed
                                    </span>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            {canAccess ? (
                <Link
                    href={isPurchased ? `/courses/${courseId}/learn?lessonId=${lesson.id}` : `/learn/${lesson.id}?courseId=${courseId}`}
                    className="flex items-center rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-bold text-blue-400 transition-all hover:bg-blue-500 hover:text-white hover:border-blue-500"
                >
                    {isPurchased ? "Start" : "Preview"}
                </Link>
            ) : (
                <div className="flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Lock className="h-3 w-3" />
                    Locked
                </div>
            )}
        </div>
    );
}
