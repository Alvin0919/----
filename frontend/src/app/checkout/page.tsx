"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Course, getCourseById } from "@/services/mockData";
import { useAuth } from "@/context/AuthContext";

function CheckoutContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { user } = useAuth();
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);

    const courseId = searchParams.get("courseId");

    useEffect(() => {
        if (courseId) {
            getCourseById(Number(courseId)).then((data) => {
                setCourse(data || null);
                setLoading(false);
            });
        }
    }, [courseId]);

    const handlePayment = async () => {
        setProcessing(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Mock save purchase
        if (courseId) {
            localStorage.setItem(`course_${courseId}_purchased`, "true");
        }

        alert("Payment Successful! (Fake)");
        // In real app, update user context or fetch new data
        router.push(`/courses/${courseId}`);
    };

    if (loading) return <div className="flex h-64 items-center justify-center">Loading...</div>;
    if (!course) return <div className="flex h-64 items-center justify-center">Course not found</div>;

    if (!user) {
        return (
            <div className="flex h-64 flex-col items-center justify-center gap-4">
                <p>Please login to purchase this course.</p>
                <button
                    onClick={() => router.push("/login")}
                    className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Go to Login
                </button>
            </div>
        );
    }

    return (
        <div className="w-full max-w-lg rounded-lg bg-white p-8 shadow-lg">
            <h1 className="mb-6 text-center text-2xl font-bold">Checkout</h1>

            <div className="mb-6 rounded-lg border bg-gray-50 p-4">
                <h2 className="font-bold text-gray-900">{course.title}</h2>
                <p className="text-sm text-gray-600">{course.description}</p>
                <div className="mt-4 flex items-center justify-between border-t pt-4">
                    <span className="font-medium">Total</span>
                    <span className="text-xl font-bold text-blue-600">NT$ {course.price}</span>
                </div>
            </div>

            <div className="mb-6 space-y-4">
                <div className="rounded border p-4">
                    <h3 className="mb-2 font-medium">Payment Method</h3>
                    <div className="flex items-center gap-2">
                        <input type="radio" checked readOnly className="h-4 w-4 text-blue-600" />
                        <span>Credit Card (Fake)</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-500">
                        No real money will be charged.
                    </div>
                </div>
            </div>

            <button
                onClick={handlePayment}
                disabled={processing}
                className="w-full rounded-md bg-green-600 py-3 font-bold text-white hover:bg-green-700 disabled:bg-gray-400"
            >
                {processing ? "Processing..." : "Confirm Payment"}
            </button>

            <button
                onClick={() => router.back()}
                className="mt-4 w-full text-sm text-gray-500 hover:underline"
            >
                Cancel
            </button>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <div className="container mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
            <Suspense fallback={<div className="flex h-64 items-center justify-center">Loading checkout...</div>}>
                <CheckoutContent />
            </Suspense>
        </div>
    );
}
