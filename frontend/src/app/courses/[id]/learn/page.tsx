"use client";

import { useEffect, useState, useRef, use } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
    getCourseById,
    getCourseProgress,
    submitLesson,
    updateProgress,
    LessonProgress,
    Lesson,
    CourseWithLessons
} from "@/services/api";
import {
    CheckCircle,
    Circle,
    PlayCircle,
    Lock,
    ChevronLeft,
    ChevronRight,
    Trophy,
    Menu,
    FileText
} from "lucide-react";
import { cn } from "@/lib/utils";

// Declare YouTube IFrame API types
declare global {
    interface Window {
        YT: any;
        onYouTubeIframeAPIReady: () => void;
    }
}

const getYouTubeId = (url: string) => {
    if (!url) return "dQw4w9WgXcQ"; // Default fallback
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : "dQw4w9WgXcQ";
};

export default function LearningPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const courseId = Number(id);

    const [course, setCourse] = useState<CourseWithLessons | null>(null);
    const [progressMap, setProgressMap] = useState<Map<number, LessonProgress>>(new Map());
    const [activeLessonId, setActiveLessonId] = useState<number | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Video state - YouTube IFrame Player
    const playerRef = useRef<any>(null);
    const [ytReady, setYtReady] = useState(false);
    const [videoDuration, setVideoDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

    const searchParams = useSearchParams();
    const initialLessonId = searchParams.get("lessonId");


    // Fetch data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [courseData, progressData] = await Promise.all([
                    getCourseById(courseId),
                    getCourseProgress(courseId)
                ]);

                if (!courseData.hasPurchased) {
                    router.push(`/courses/${courseId}`);
                    return;
                }

                setCourse(courseData);

                const pMap = new Map();
                progressData.forEach(p => pMap.set(p.lessonId, p));
                setProgressMap(pMap);

                // Set initial active lesson
                if (courseData.lessons.length > 0) {
                    let targetLessonId = null;

                    // Check if lessonId is provided in URL
                    if (initialLessonId) {
                        const requestedId = Number(initialLessonId);
                        if (courseData.lessons.some(l => l.id === requestedId)) {
                            targetLessonId = requestedId;
                        }
                    }

                    if (!targetLessonId) {
                        // Fallback to first incomplete or first lesson
                        const firstIncomplete = courseData.lessons.find(l => {
                            const p = pMap.get(l.id);
                            return !p?.isCompleted;
                        });
                        targetLessonId = firstIncomplete ? firstIncomplete.id : courseData.lessons[0].id;
                    }

                    setActiveLessonId(targetLessonId);
                }
            } catch (error) {
                console.error("Failed to load course data", error);
                // Handle error (e.g. redirect or show message)
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, [courseId, router, initialLessonId]);

    // Load YouTube IFrame API
    useEffect(() => {
        if (!window.YT) {
            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            const firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

            window.onYouTubeIframeAPIReady = () => {
                setYtReady(true);
            };
        } else {
            setYtReady(true);
        }
    }, []);

    // Initialize YouTube Player when API is ready and lesson is active
    useEffect(() => {
        const currentLesson = course?.lessons.find(l => l.id === activeLessonId);
        if (!ytReady || !activeLessonId || !currentLesson) return;

        // Cleanup previous player
        if (playerRef.current) {
            try {
                playerRef.current.destroy();
            } catch (e) {
                console.error('Error destroying player:', e);
            }
        }

        // Small delay to ensure iframe is in DOM
        const timer = setTimeout(() => {
            try {
                playerRef.current = new window.YT.Player('youtube-player-iframe', {
                    videoId: getYouTubeId(currentLesson.contentUrl),
                    playerVars: {
                        autoplay: 0,
                        controls: 1,
                        modestbranding: 1,
                        rel: 0,
                        enablejsapi: 1,
                    },
                    events: {
                        onReady: (event: any) => {
                            const duration = event.target.getDuration();
                            setVideoDuration(duration);

                            // Resume from last position if available
                            const progress = progressMap.get(activeLessonId);
                            if (progress && progress.lastSeconds) {
                                event.target.seekTo(progress.lastSeconds, true);
                            }
                        },
                        onStateChange: (event: any) => {
                            const PlayerState = window.YT.PlayerState;
                            if (event.data === PlayerState.PLAYING) {
                                setIsPlaying(true);
                            } else if (event.data === PlayerState.PAUSED || event.data === PlayerState.ENDED) {
                                setIsPlaying(false);
                            }

                            // Handle video end
                            if (event.data === PlayerState.ENDED) {
                                handleVideoComplete();
                            }
                        },
                    },
                });
            } catch (error) {
                console.error('Error initializing YouTube player:', error);
            }
        }, 100);

        return () => {
            clearTimeout(timer);
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        };
    }, [ytReady, activeLessonId, course]);

    // Track progress while playing
    useEffect(() => {
        if (progressIntervalRef.current) {
            clearInterval(progressIntervalRef.current);
        }

        if (isPlaying && playerRef.current && activeLessonId && videoDuration > 0) {
            progressIntervalRef.current = setInterval(() => {
                try {
                    const time = playerRef.current.getCurrentTime();
                    setCurrentTime(time);

                    const percent = Math.min(100, Math.round((time / videoDuration) * 100));

                    // Update backend every 10 seconds
                    if (Math.floor(time) % 10 === 0) {
                        updateBackendProgress(activeLessonId, time, percent);
                    }

                    // Auto-complete at 100%
                    const progress = progressMap.get(activeLessonId);
                    if (percent >= 100 && !progress?.isCompleted) {
                        updateBackendProgress(activeLessonId, time, percent, true);
                    }
                } catch (error) {
                    console.error('Error tracking progress:', error);
                }
            }, 1000);
        }

        return () => {
            if (progressIntervalRef.current) {
                clearInterval(progressIntervalRef.current);
            }
        };
    }, [isPlaying, activeLessonId, videoDuration]);

    // Save progress before leaving
    useEffect(() => {
        const handleBeforeUnload = () => {
            if (playerRef.current && activeLessonId && videoDuration > 0) {
                try {
                    const time = playerRef.current.getCurrentTime();
                    const percent = Math.round((time / videoDuration) * 100);
                    navigator.sendBeacon(`/api/lessons/${activeLessonId}/progress`, JSON.stringify({
                        lastWatchSeconds: Math.floor(time),
                        lastProgressPercent: percent
                    }));
                } catch (error) {
                    console.error('Error saving progress on unload:', error);
                }
            }
        };

        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, [activeLessonId, videoDuration]);

    // Find active lesson object
    const activeLesson = course?.lessons.find(l => l.id === activeLessonId);
    const activeProgress = activeLessonId ? progressMap.get(activeLessonId) : undefined;

    // Helper functions
    const updateBackendProgress = async (lessonId: number, seconds: number, percent: number, completed: boolean = false) => {
        try {
            await updateProgress(lessonId, {
                lastWatchSeconds: Math.floor(seconds),
                lastProgressPercent: percent
            });

            // Update local progress map
            setProgressMap(prev => {
                const newMap = new Map(prev);
                const existing = newMap.get(lessonId);
                newMap.set(lessonId, {
                    ...existing,
                    lessonId,
                    progressPercent: percent,
                    lastSeconds: Math.floor(seconds),
                    isCompleted: completed || existing?.isCompleted || percent >= 90,
                    isSubmitted: existing?.isSubmitted || false
                });
                return newMap;
            });
        } catch (error) {
            console.error('Failed to update progress:', error);
        }
    };

    const handleVideoComplete = () => {
        if (activeLessonId && videoDuration > 0) {
            updateBackendProgress(activeLessonId, videoDuration, 100, true);
        }
    };

    // Navigation handlers
    const handleLessonChange = (lessonId: number) => {
        setActiveLessonId(lessonId);
        // In a real app, we might want to save current playback position before switching
    };

    const handleNextLesson = () => {
        if (!course || !activeLessonId) return;
        const currentIndex = course.lessons.findIndex(l => l.id === activeLessonId);
        if (currentIndex < course.lessons.length - 1) {
            setActiveLessonId(course.lessons[currentIndex + 1].id);
        }
    };

    const handlePrevLesson = () => {
        if (!course || !activeLessonId) return;
        const currentIndex = course.lessons.findIndex(l => l.id === activeLessonId);
        if (currentIndex > 0) {
            setActiveLessonId(course.lessons[currentIndex - 1].id);
        }
    };

    const handleClaimXp = async () => {
        if (!activeLessonId) return;
        try {
            const result = await submitLesson(activeLessonId);
            // Update local state to reflect submission
            setProgressMap(prev => {
                const newMap = new Map(prev);
                const p = newMap.get(activeLessonId);
                if (p) {
                    newMap.set(activeLessonId, { ...p, isSubmitted: true });
                }
                return newMap;
            });
            alert(`XP Claimed! New Level: ${result.newLevel}, XP: ${result.newXp}`);
        } catch (error) {
            console.error("Failed to claim XP", error);
            alert("Failed to claim XP");
        }
    };

    // Render loading state
    if (isLoading) {
        return <div className="flex h-screen items-center justify-center bg-gray-900 text-white">Loading...</div>;
    }

    if (!course) return null;

    return (
        <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden font-sans">
            {/* Sidebar */}
            <aside
                className={`
          fixed inset-y-0 left-0 z-50 w-80 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:relative md:translate-x-0
        `}
            >
                <div className="flex flex-col h-full">
                    <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                        <h2 className="font-bold text-lg truncate" title={course.title}>{course.title}</h2>
                        <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {/* Assuming flat list of lessons for now, or grouped if backend supported chapters. 
                The current Lesson entity doesn't explicitly show chapters, so we'll list them. 
            */}
                        {/* Sidebar Content */}
                        <div className="space-y-6">
                            {course.chapters && course.chapters.length > 0 ? (
                                course.chapters.map((chapter) => (
                                    <div key={chapter.id} className="space-y-2">
                                        <h3 className="px-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            {chapter.title}
                                        </h3>
                                        <div className="space-y-1">
                                            {chapter.lessons.map((lesson, index) => {
                                                const progress = progressMap.get(lesson.id);
                                                const isActive = lesson.id === activeLessonId;
                                                const isCompleted = progress?.isCompleted;
                                                const isSubmitted = progress?.isSubmitted;

                                                return (
                                                    <button
                                                        key={lesson.id}
                                                        onClick={() => handleLessonChange(lesson.id)}
                                                        className={`
                                                            w-full flex items-center gap-3 p-2 px-3 rounded-lg text-left transition-colors
                                                            ${isActive ? "bg-blue-600/20 border border-blue-500/50" : "hover:bg-gray-800 border border-transparent"}
                                                        `}
                                                    >
                                                        <div className="flex-shrink-0">
                                                            {isCompleted ? (
                                                                <CheckCircle className="w-4 h-4 text-green-500" />
                                                            ) : (
                                                                <Circle className={`w-4 h-4 ${isActive ? "text-blue-400" : "text-gray-600"}`} />
                                                            )}
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className={`text-sm font-medium truncate flex items-center gap-2 ${isActive ? "text-blue-100" : "text-gray-300"}`}>
                                                                {lesson.contentType === 'video' ? (
                                                                    <PlayCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                                                                ) : (
                                                                    <FileText className="w-3 h-3 text-green-400 flex-shrink-0" />
                                                                )}
                                                                <span className="truncate">{lesson.title}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 mt-0.5">
                                                                {progress && progress.progressPercent > 0 && (
                                                                    <>
                                                                        {!isCompleted ? (
                                                                            <div className="text-[10px] text-blue-400">
                                                                                {progress.progressPercent}% watched
                                                                            </div>
                                                                        ) : !isSubmitted ? (
                                                                            <div className="text-[10px] font-bold text-green-400 animate-pulse">
                                                                                100% Get XP!!!
                                                                            </div>
                                                                        ) : (
                                                                            <div className="text-[10px] text-yellow-500 flex items-center gap-1">
                                                                                <Trophy className="w-3 h-3" /> XP Claimed
                                                                            </div>
                                                                        )}
                                                                    </>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                // Fallback for flat lesson list
                                <div className="space-y-1">
                                    {course.lessons.map((lesson, index) => {
                                        const progress = progressMap.get(lesson.id);
                                        const isActive = lesson.id === activeLessonId;
                                        const isCompleted = progress?.isCompleted;
                                        const isSubmitted = progress?.isSubmitted;

                                        return (
                                            <button
                                                key={lesson.id}
                                                onClick={() => handleLessonChange(lesson.id)}
                                                className={`
                                                    w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors
                                                    ${isActive ? "bg-blue-600/20 border border-blue-500/50" : "hover:bg-gray-800 border border-transparent"}
                                                `}
                                            >
                                                <div className="flex-shrink-0">
                                                    {isCompleted ? (
                                                        <CheckCircle className="w-5 h-5 text-green-500" />
                                                    ) : (
                                                        <Circle className={`w-5 h-5 ${isActive ? "text-blue-400" : "text-gray-600"}`} />
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className={`text-sm font-medium truncate flex items-center gap-2 ${isActive ? "text-blue-100" : "text-gray-300"}`}>
                                                        {lesson.contentType === 'video' ? (
                                                            <PlayCircle className="w-3 h-3 text-blue-400 flex-shrink-0" />
                                                        ) : (
                                                            <FileText className="w-3 h-3 text-green-400 flex-shrink-0" />
                                                        )}
                                                        <span className="truncate">{index + 1}. {lesson.title}</span>
                                                    </div>
                                                    <div className="text-xs text-gray-500 mt-0.5 flex items-center gap-2">
                                                        {progress && progress.progressPercent > 0 && (
                                                            <>
                                                                {!isCompleted ? (
                                                                    <span className="text-blue-400">
                                                                        {progress.progressPercent}% watched
                                                                    </span>
                                                                ) : !isSubmitted ? (
                                                                    <span className="font-bold text-green-400 animate-pulse">
                                                                        100% Get XP!!!
                                                                    </span>
                                                                ) : (
                                                                    <span className="text-yellow-500 flex items-center gap-1">
                                                                        <Trophy className="w-3 h-3" /> XP Claimed
                                                                    </span>
                                                                )}
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {/* Mobile Header */}
                <div className="md:hidden p-4 bg-gray-900 border-b border-gray-800 flex items-center">
                    <button onClick={() => setIsSidebarOpen(true)} className="mr-3">
                        <Menu className="w-6 h-6" />
                    </button>
                    <h1 className="font-bold truncate">{activeLesson?.title}</h1>
                </div>

                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        {/* Video Player Container */}
                        <div className="aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-gray-800 relative group">
                            {activeLesson ? (
                                <div
                                    id="youtube-player-iframe"
                                    className="w-full h-full"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500">
                                    Select a lesson to start
                                </div>
                            )}
                        </div>

                        {/* Lesson Info & Actions */}
                        <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
                            <div className="space-y-2">
                                <h1 className="text-2xl md:text-3xl font-bold text-white">
                                    {activeLesson?.title}
                                </h1>
                                <p className="text-gray-400">
                                    {/* Description placeholder */}
                                    Master the fundamentals of this topic in this comprehensive lesson.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3 w-full md:w-auto">
                                {/* Navigation Buttons */}
                                <div className="flex gap-2">
                                    <button
                                        onClick={handlePrevLesson}
                                        disabled={!activeLessonId || course.lessons.findIndex(l => l.id === activeLessonId) === 0}
                                        className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
                                    >
                                        Previous
                                    </button>
                                    <button
                                        onClick={handleNextLesson}
                                        disabled={!activeLessonId || course.lessons.findIndex(l => l.id === activeLessonId) === course.lessons.length - 1}
                                        className="flex-1 px-4 py-2 bg-gray-800 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-sm font-medium transition-colors"
                                    >
                                        Next
                                    </button>
                                </div>

                                {/* Rewards Card */}
                                <div className="bg-gray-900 rounded-xl p-4 border border-gray-800 w-full">
                                    <h3 className="font-bold mb-3 flex items-center gap-2 text-sm text-gray-300">
                                        <Trophy className="w-4 h-4 text-yellow-500" />
                                        Lesson Rewards
                                    </h3>

                                    <div className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg border border-gray-700 mb-3">
                                        <span className="text-gray-400 text-sm">Completion XP</span>
                                        <span className="font-bold text-yellow-500">+{activeLesson?.expReward || 100} XP</span>
                                    </div>

                                    {activeProgress?.isCompleted && !activeProgress?.isSubmitted ? (
                                        <button
                                            onClick={handleClaimXp}
                                            className="w-full px-4 py-2 bg-yellow-500 hover:bg-yellow-400 text-black font-bold rounded-lg text-sm transition-colors flex items-center justify-center gap-2 animate-pulse"
                                        >
                                            <Trophy className="w-4 h-4" />
                                            Claim XP
                                        </button>
                                    ) : activeProgress?.isSubmitted ? (
                                        <div className="w-full px-4 py-2 bg-green-500/20 border border-green-500/30 text-green-400 font-bold rounded-lg text-sm flex items-center justify-center gap-2">
                                            <CheckCircle className="w-4 h-4" />
                                            XP Claimed
                                        </div>
                                    ) : (
                                        <div className="w-full px-4 py-2 bg-gray-800 text-gray-500 font-bold rounded-lg text-sm flex items-center justify-center gap-2 cursor-not-allowed border border-gray-700">
                                            <Lock className="w-4 h-4" />
                                            Watch to Unlock
                                        </div>
                                    )}
                                </div>

                                {activeProgress?.isCompleted && (
                                    <button
                                        onClick={handleNextLesson}
                                        className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-lg transition-colors flex items-center justify-center gap-2"
                                    >
                                        Complete & Next <ChevronRight className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
