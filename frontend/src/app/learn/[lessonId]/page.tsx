"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle, Trophy, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getCourseById, updateProgress, submitLesson, CourseWithLessons, Lesson, getLessonById } from "@/services/api";

export default function LearnPage() {
    const params = useParams();
    const router = useRouter();
    const { user, refreshUser } = useAuth();
    const [course, setCourse] = useState<CourseWithLessons | null>(null);
    const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [isCompleted, setIsCompleted] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false); // Has claimed XP?
    const [watchTime, setWatchTime] = useState(0);
    const [submitting, setSubmitting] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const playerRef = useRef<any>(null);

    // Mock video duration (in seconds) - in a real app this would come from the video metadata
    // For YouTube, we can get it from the player API
    const [videoDuration, setVideoDuration] = useState(0);

    const searchParams = useSearchParams();
    const courseId = searchParams.get("courseId");
    const [hasPurchased, setHasPurchased] = useState(false);

    useEffect(() => {
        if (params.lessonId) {
            const lessonId = Number(params.lessonId);

            getLessonById(lessonId).then(data => {
                setCurrentLesson(data);
                setLoading(false);
            }).catch(err => {
                console.error(err);
                setLoading(false);
            });
        }
    }, [params.lessonId]);

    useEffect(() => {
        if (courseId) {
            getCourseById(Number(courseId)).then(data => {
                setCourse(data);
                setHasPurchased(data.hasPurchased || false);
            }).catch(console.error);
        }
    }, [courseId]);

    // Timer for watch progress
    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (isPlaying && currentLesson) {
            timer = setInterval(() => {
                if (playerRef.current) {
                    const currentTime = Math.floor(playerRef.current.getCurrentTime());
                    setWatchTime(currentTime);

                    // Update progress every 10 seconds
                    if (currentTime > 0 && currentTime % 10 === 0) {
                        updateBackendProgress(currentTime);
                    }

                    // Check completion (e.g., 90% watched)
                    if (videoDuration > 0 && currentTime >= videoDuration * 0.9 && !isCompleted) {
                        setIsCompleted(true);
                        // Also update backend immediately upon completion
                        updateBackendProgress(currentTime);
                    }
                }
            }, 1000);
        }

        return () => clearInterval(timer);
    }, [isPlaying, currentLesson, isCompleted, videoDuration]);

    const updateBackendProgress = async (seconds: number) => {
        if (!currentLesson) return;
        try {
            const percent = videoDuration > 0 ? Math.min(100, Math.floor((seconds / videoDuration) * 100)) : 0;
            const response = await updateProgress(currentLesson.id, {
                lastWatchSeconds: seconds,
                lastProgressPercent: percent
            });

            if (response.isCompleted) {
                setIsCompleted(true);
            }
        } catch (error) {
            console.error("Failed to update progress:", error);
        }
    };



    const handleClaimXP = async () => {
        if (!currentLesson || submitting) return;

        setSubmitting(true);
        try {
            const response = await submitLesson(currentLesson.id);
            if (response.leveledUp) {
                alert(`Congratulations! You leveled up to Level ${response.newLevel}!`);
            } else {
                alert(`You gained ${currentLesson.expReward} XP!`);
            }
            setIsSubmitted(true);
            await refreshUser(); // Refresh user data to update XP in navbar
        } catch (error) {
            console.error("Failed to claim XP:", error);
            if (error instanceof Error && error.message.includes("already claimed")) {
                setIsSubmitted(true);
                alert("You have already claimed XP for this lesson.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const getYouTubeId = (url: string) => {
        if (!url) return "dQw4w9WgXcQ"; // Default fallback
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : "dQw4w9WgXcQ";
    };

    if (loading) return (
        <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        </div>
    );

    if (!currentLesson) return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#0b1120] text-white">
            <h2 className="text-2xl font-bold">Lesson not found</h2>
            <Link href="/courses" className="mt-4 text-blue-400 hover:underline">Back to Courses</Link>
        </div>
    );

    const videoId = getYouTubeId(currentLesson.contentUrl);

    return (
        <div className="min-h-screen bg-[#0b1120] text-gray-100">
            {/* Top Bar */}
            <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-[#0f172a]">
                <div className="flex items-center gap-4">
                    <Link href={courseId ? `/courses/${courseId}` : "/courses"} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5 text-gray-400" />
                    </Link>
                    <div>
                        <h1 className="font-bold text-sm md:text-base">{currentLesson.title}</h1>
                        <p className="text-xs text-gray-500">{course?.title}</p>
                    </div>
                </div>

                {isCompleted && hasPurchased && (
                    <div className="flex items-center gap-2">
                        {!isSubmitted ? (
                            <button
                                onClick={handleClaimXP}
                                disabled={submitting}
                                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-full text-sm transition-all animate-pulse"
                            >
                                <Trophy className="w-4 h-4" />
                                {submitting ? "Claiming..." : `Claim ${currentLesson.expReward} XP`}
                            </button>
                        ) : (
                            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 font-bold rounded-full text-sm border border-green-500/30">
                                <CheckCircle className="w-4 h-4" />
                                XP Claimed
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <div className="aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800 relative group">
                    {currentLesson.videoType === "LOCAL" ? (
                        <video
                            ref={playerRef}
                            className="w-full h-full"
                            controls
                            autoPlay={isPlaying}
                            onPlay={() => setIsPlaying(true)}
                            onPause={() => setIsPlaying(false)}
                            onLoadedMetadata={(e) => setVideoDuration(e.currentTarget.duration)}
                            src={currentLesson.contentUrl.startsWith("http") ? currentLesson.contentUrl : `http://localhost:8080${currentLesson.contentUrl}`}
                        >
                            Your browser does not support the video tag.
                        </video>
                    ) : (
                        <iframe
                            src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&origin=${typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : ''}`}
                            className="w-full h-full"
                            title={currentLesson.title}
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                            loading="lazy"
                        />
                    )}
                </div>

                <div className="mt-8 grid gap-8 md:grid-cols-3">
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-[#1e293b] rounded-xl p-6 border border-gray-700">
                            <h2 className="text-xl font-bold mb-4">Lesson Description</h2>
                            <p className="text-gray-300 leading-relaxed">
                                In this lesson, we will explore the core concepts of {currentLesson.title}.
                                {hasPurchased ? " Watch the video completely to unlock the XP reward and proceed to the next module." : ""}
                            </p>
                        </div>
                    </div>

                    <div className="md:col-span-1">
                        {hasPurchased ? (
                            <div className="bg-[#1e293b] rounded-xl p-6 border border-gray-700 sticky top-24">
                                <h3 className="font-bold mb-4 flex items-center gap-2">
                                    <Trophy className="w-4 h-4 text-yellow-500" />
                                    Lesson Rewards
                                </h3>
                                <div className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                                    <span className="text-gray-400">Completion XP</span>
                                    <span className="font-bold text-yellow-500">+{currentLesson.expReward} XP</span>
                                </div>

                                {!isCompleted && (
                                    <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg flex gap-3">
                                        <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                                        <p className="text-xs text-blue-300">
                                            Watch the entire video to complete this lesson.
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="bg-[#1e293b] rounded-xl p-6 border border-gray-700 sticky top-24">
                                <h3 className="font-bold mb-4 text-white">Unlock Full Course</h3>
                                <p className="text-sm text-gray-400 mb-4">
                                    Purchase this course to unlock all lessons, earn XP, and get a certificate.
                                </p>
                                <Link
                                    href={courseId ? `/courses/${courseId}` : "/courses"}
                                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 text-center font-bold text-white transition-all hover:bg-blue-700"
                                >
                                    View Course
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
