const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

// Helper to get auth token from localStorage
const getAuthToken = (): string | null => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
};

// Helper to make authenticated requests
async function fetchWithAuth<T = any>(url: string, options: RequestInit = {}): Promise<T> {
    const token = getAuthToken();
    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(options.headers as Record<string, string>),
    };

    if (token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${url}`, {
        ...options,
        headers,
    });

    if (!response.ok) {
        let errorMessage = `HTTP ${response.status}`;
        try {
            const errorText = await response.text();
            // Try to parse as JSON first
            try {
                const errorJson = JSON.parse(errorText);
                errorMessage = errorJson.message || errorJson.error || errorText;
            } catch {
                // If not JSON, use the text as is
                errorMessage = errorText || errorMessage;
            }
        } catch (e) {
            console.error("Error parsing error response:", e);
        }
        throw new Error(errorMessage);
    }

    return response.json();
}

// Course Types
export interface Lesson {
    id: number;
    title: string;
    contentType: "video" | "article";
    contentUrl: string;
    isTrial: boolean;
    orderIndex: number;
    expReward: number;
    videoType?: "YOUTUBE" | "LOCAL";
}

export interface Course {
    id: number;
    title: string;
    description: string;
    price: number;
    imageUrl?: string;
    isPublished: boolean;
    hasPurchased?: boolean;
}

export interface Chapter {
    id: number;
    title: string;
    description: string;
    orderIndex: number;
    lessons: Lesson[];
}

export interface CourseWithLessons extends Course {
    lessons: Lesson[];
    chapters: Chapter[];
}

// Progress Types
export interface ProgressUpdateRequest {
    lastWatchSeconds: number;
    lastProgressPercent: number;
}

export interface ProgressUpdateResponse {
    lessonId: number;
    lastProgressPercent: number;
    isCompleted: boolean;
    completedAt?: string;
}

export interface SubmitResponse {
    lessonId: number;
    expAwarded: number;
    totalExp: number;
    newLevel?: number;
    leveledUp: boolean;
}

// Order/Purchase Types
export interface Order {
    id: number;
    userId: number;
    courseId: number;
    amount: number;
    status: "CREATED" | "PAID";
    createdAt: string;
    paidAt?: string;
    orderNumber?: string; // Formatted order number: yyyyMMddHHmmss + ID
}

export interface UserCourse {
    id: number;
    courseId: number;
    purchaseAt: string;
    expiredAt?: string;
}

// ==================== API Functions ====================

// Courses
export async function getCourses(): Promise<Course[]> {
    return fetchWithAuth("/api/courses");
}

export async function getCourseById(id: number): Promise<CourseWithLessons> {
    return fetchWithAuth(`/api/courses/${id}`);
}

export async function getLessonById(id: number): Promise<Lesson> {
    return fetchWithAuth(`/api/lessons/${id}`);
}

export async function uploadVideo(lessonId: number, file: File): Promise<Lesson> {
    const token = localStorage.getItem("token");
    if (!token) {
        throw new Error("請先登入");
    }

    const formData = new FormData();
    formData.append("file", file);

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
    const uploadUrl = `${apiUrl}/api/lessons/${lessonId}/video`;

    console.log("Uploading to:", uploadUrl);
    console.log("File:", file.name, file.size, "bytes");

    try {
        const response = await fetch(uploadUrl, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`
            },
            body: formData
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Upload failed:", response.status, errorText);
            throw new Error(`上傳失敗 (${response.status}): ${errorText || response.statusText}`);
        }

        return response.json();
    } catch (error) {
        console.error("Upload error:", error);
        if (error instanceof TypeError && error.message === "Failed to fetch") {
            throw new Error("無法連接到後端伺服器，請確認後端是否正在運行 (http://localhost:8080)");
        }
        throw error;
    }
}

export async function getUserCourses(): Promise<Course[]> {
    return fetchWithAuth("/api/courses/my-courses");
}

// Orders
export async function createOrder(courseId: number): Promise<Order> {
    return fetchWithAuth<Order>("/api/orders", {
        method: "POST",
        body: JSON.stringify({ courseId }),
    });
}

export async function getOrderById(orderId: number): Promise<Order> {
    return fetchWithAuth(`/api/orders/${orderId}`);
}

export async function payOrder(orderId: number, courseId?: number): Promise<Order> {
    const body = courseId ? JSON.stringify({ courseId }) : undefined;
    return fetchWithAuth(`/api/orders/${orderId}/pay`, {
        method: "POST",
        body,
    });
}

// Deprecated: Use createOrder -> payOrder instead
export async function purchaseCourse(courseId: number): Promise<Order> {
    // This is kept for backward compatibility but should be refactored
    const order = await createOrder(courseId);
    return payOrder(order.id, courseId);
}

export async function getUserOrders(): Promise<Order[]> {
    return fetchWithAuth("/api/orders/my-orders");
}

// Learning Progress
export async function updateProgress(
    lessonId: number,
    data: ProgressUpdateRequest
): Promise<ProgressUpdateResponse> {
    return fetchWithAuth(`/api/lessons/${lessonId}/progress`, {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export interface LessonProgress {
    lessonId: number;
    progressPercent: number;
    lastSeconds: number;
    isCompleted: boolean;
    isSubmitted: boolean;
}

export interface SubmitResult {
    newXp: number;
    newLevel: number;
    leveledUp: boolean;
}

export async function getCourseProgress(courseId: number): Promise<LessonProgress[]> {
    return fetchWithAuth(`/api/courses/${courseId}/progress`);
}

export async function submitLesson(lessonId: number): Promise<SubmitResult> {
    return fetchWithAuth(`/api/lessons/${lessonId}/submit`, {
        method: "POST",
    });
}

// User Profile (for XP/Level display)
export async function getUserProfile() {
    return fetchWithAuth("/api/users/me");
}

// Leaderboard
export interface LeaderboardEntry {
    rank: number;
    name: string;
    title: string;
    level: number;
    score: number;
    avatar: string;
}

export async function getSemesterLeaderboard(): Promise<LeaderboardEntry[]> {
    return fetchWithAuth("/api/leaderboard/semester");
}

export async function getWeeklyLeaderboard(): Promise<LeaderboardEntry[]> {
    return fetchWithAuth("/api/leaderboard/weekly");
}
