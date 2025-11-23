"use client";

import { useEffect, useState } from "react";
import { getCourses, CourseWithLessons, getCourseById, uploadVideo } from "@/services/api";
import { Upload, Video, Youtube, CheckCircle, Loader2 } from "lucide-react";

export default function VideoManagementPage() {
    const [courses, setCourses] = useState<CourseWithLessons[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<CourseWithLessons | null>(null);
    const [uploading, setUploading] = useState<number | null>(null);
    const [uploadProgress, setUploadProgress] = useState<{ [key: number]: number }>({});

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = async () => {
        try {
            const coursesData = await getCourses();
            // Load detailed course data with lessons
            const detailedCourses = await Promise.all(
                coursesData.map(c => getCourseById(c.id))
            );
            setCourses(detailedCourses);
        } catch (error) {
            console.error("Failed to load courses:", error);
        }
    };

    const handleFileUpload = async (lessonId: number, file: File) => {
        setUploading(lessonId);
        setUploadProgress({ ...uploadProgress, [lessonId]: 0 });

        try {
            await uploadVideo(lessonId, file);
            alert("影片上傳成功！");

            // Reload course data to reflect changes
            if (selectedCourse) {
                const updatedCourse = await getCourseById(selectedCourse.id);
                setSelectedCourse(updatedCourse);

                // Update courses list
                setCourses(prev => prev.map(c =>
                    c.id === updatedCourse.id ? updatedCourse : c
                ));
            }
        } catch (error) {
            console.error("Upload failed:", error);
            alert("影片上傳失敗，請重試");
        } finally {
            setUploading(null);
            setUploadProgress({ ...uploadProgress, [lessonId]: 100 });
        }
    };

    const handleFileSelect = (lessonId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            if (!file.type.startsWith("video/")) {
                alert("請選擇影片檔案（.mp4, .webm, .ogg）");
                return;
            }
            handleFileUpload(lessonId, file);
        }
    };

    return (
        <div className="min-h-screen bg-[#0b1120] text-gray-100 p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
                    <Video className="w-8 h-8 text-blue-500" />
                    影片管理系統
                </h1>

                <div className="grid md:grid-cols-3 gap-6">
                    {/* Course List */}
                    <div className="md:col-span-1 bg-[#1e293b] rounded-xl p-6 border border-gray-700">
                        <h2 className="text-xl font-bold mb-4">課程列表</h2>
                        <div className="space-y-2">
                            {courses.map(course => (
                                <button
                                    key={course.id}
                                    onClick={() => setSelectedCourse(course)}
                                    className={`w-full text-left p-3 rounded-lg transition-colors ${selectedCourse?.id === course.id
                                            ? "bg-blue-600 text-white"
                                            : "bg-gray-800 hover:bg-gray-700"
                                        }`}
                                >
                                    <div className="font-medium">{course.title}</div>
                                    <div className="text-xs text-gray-400 mt-1">
                                        {course.lessons?.length || 0} 個單元
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Lesson List */}
                    <div className="md:col-span-2 bg-[#1e293b] rounded-xl p-6 border border-gray-700">
                        {selectedCourse ? (
                            <>
                                <h2 className="text-xl font-bold mb-4">
                                    {selectedCourse.title} - 單元管理
                                </h2>
                                <div className="space-y-3">
                                    {selectedCourse.lessons?.map((lesson) => (
                                        <div
                                            key={lesson.id}
                                            className="bg-gray-800 p-4 rounded-lg border border-gray-700"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1">
                                                    <h3 className="font-medium mb-1">{lesson.title}</h3>
                                                    <div className="flex items-center gap-2 text-sm">
                                                        {lesson.videoType === "LOCAL" ? (
                                                            <span className="flex items-center gap-1 text-green-400">
                                                                <Video className="w-4 h-4" />
                                                                本地影片
                                                            </span>
                                                        ) : (
                                                            <span className="flex items-center gap-1 text-red-400">
                                                                <Youtube className="w-4 h-4" />
                                                                YouTube
                                                            </span>
                                                        )}
                                                        <span className="text-gray-500">
                                                            {lesson.contentUrl?.substring(0, 50)}...
                                                        </span>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {uploading === lesson.id ? (
                                                        <div className="flex items-center gap-2 text-blue-400">
                                                            <Loader2 className="w-4 h-4 animate-spin" />
                                                            上傳中...
                                                        </div>
                                                    ) : (
                                                        <>
                                                            <label
                                                                htmlFor={`file-${lesson.id}`}
                                                                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg cursor-pointer transition-colors flex items-center gap-2 text-sm"
                                                            >
                                                                <Upload className="w-4 h-4" />
                                                                上傳影片
                                                            </label>
                                                            <input
                                                                id={`file-${lesson.id}`}
                                                                type="file"
                                                                accept="video/*"
                                                                onChange={(e) => handleFileSelect(lesson.id, e)}
                                                                className="hidden"
                                                            />
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                            {uploadProgress[lesson.id] === 100 && (
                                                <div className="mt-2 flex items-center gap-2 text-green-400 text-sm">
                                                    <CheckCircle className="w-4 h-4" />
                                                    上傳完成
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </>
                        ) : (
                            <div className="text-center text-gray-500 py-12">
                                請選擇一個課程來管理其影片
                            </div>
                        )}
                    </div>
                </div>

                {/* Instructions */}
                <div className="mt-8 bg-blue-500/10 border border-blue-500/30 rounded-xl p-6">
                    <h3 className="font-bold text-blue-400 mb-2">使用說明</h3>
                    <ul className="text-sm text-gray-300 space-y-1">
                        <li>• 選擇左側的課程，右側會顯示該課程的所有單元</li>
                        <li>• 點擊「上傳影片」按鈕，選擇本地的影片檔案（建議使用 .mp4 格式）</li>
                        <li>• 上傳成功後，該單元會自動切換為「本地影片」模式</li>
                        <li>• 影片會儲存在後端的 <code className="bg-gray-800 px-1 rounded">uploads/videos/</code> 資料夾</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
