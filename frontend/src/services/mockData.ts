export interface Lesson {
    id: number;
    title: string;
    contentType: "video" | "article";
    contentUrl: string;
    isTrial: boolean;
    orderIndex: number;
    expReward: number;
}

export interface Course {
    id: number;
    title: string;
    description: string;
    price: number;
    lessons: Lesson[];
}

export const MOCK_COURSES: Course[] = [
    {
        id: 1,
        title: "Java Spring Boot Crash Course",
        description: "Learn Spring Boot from scratch in this comprehensive course. Perfect for beginners.",
        price: 1999,
        lessons: [
            {
                id: 101,
                title: "Introduction to Spring Boot",
                contentType: "video",
                contentUrl: "https://www.youtube.com/embed/9JCPn4qVR7s", // Sample video
                isTrial: true,
                orderIndex: 1,
                expReward: 100,
            },
            {
                id: 102,
                title: "Dependency Injection Explained",
                contentType: "video",
                contentUrl: "https://www.youtube.com/embed/example2",
                isTrial: false,
                orderIndex: 2,
                expReward: 150,
            },
        ],
    },
    {
        id: 2,
        title: "Next.js for Beginners",
        description: "Build modern web applications with Next.js and React.",
        price: 2499,
        lessons: [
            {
                id: 201,
                title: "Setup and Routing",
                contentType: "video",
                contentUrl: "https://www.youtube.com/embed/example3",
                isTrial: true,
                orderIndex: 1,
                expReward: 100,
            },
        ],
    },
];

export async function getCourses(): Promise<Course[]> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_COURSES;
}

export async function getCourseById(id: number): Promise<Course | undefined> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_COURSES.find((c) => c.id === id);
}
