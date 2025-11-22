"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Course, getCourses, getUserOrders, Order } from "@/services/api";
import { useAuth } from "@/context/AuthContext";

export default function CoursesPage() {
    const { user } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [coursesData, ordersData] = await Promise.all([
                    getCourses(),
                    user ? getUserOrders() : Promise.resolve([])
                ]);
                setCourses(coursesData);
                setOrders(ordersData);
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [user]);

    if (loading) return (
        <div className="flex min-h-screen items-center justify-center bg-[#0b1120]">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0b1120] text-gray-100 p-8">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold text-white">Available Courses</h1>
                    <div className="flex gap-2">
                        <span className="px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full text-xs font-medium border border-blue-500/20">
                            {courses.length} Courses
                        </span>
                    </div>
                </div>

                {/* Course Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <Link
                            href={`/courses/${course.id}`}
                            key={course.id}
                            className="group bg-[#1e293b] rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1"
                        >
                            {/* Course Image */}
                            <div className="aspect-video bg-gray-800 relative overflow-hidden">
                                {course.imageUrl ? (
                                    <img
                                        src={course.imageUrl}
                                        alt={course.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                                        <span className="text-4xl font-bold opacity-20">WSA</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b] to-transparent opacity-60"></div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-4">
                                <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                    {course.title}
                                </h2>
                                <p className="text-gray-400 text-sm line-clamp-2">
                                    {course.description}
                                </p>
                                <div className="pt-4 border-t border-gray-700 flex items-center justify-between">
                                    <span className="text-2xl font-bold text-white">
                                        ${course.price}
                                    </span>
                                    <span className="text-sm text-blue-400 font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
                                        View Details →
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Order History Section */}
                {user && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 text-xl font-bold text-white border-l-4 border-[#fbbf24] pl-4">
                            <span className="text-[#fbbf24]">🧾</span>
                            訂單紀錄
                        </div>

                        <div className="bg-[#1e293b] rounded-xl border border-gray-700 overflow-hidden">
                            {orders.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm text-gray-400">
                                        <thead className="bg-gray-800/50 text-gray-200 uppercase font-medium">
                                            <tr>
                                                <th className="px-6 py-4">Order ID</th>
                                                <th className="px-6 py-4">Course</th>
                                                <th className="px-6 py-4">Date</th>
                                                <th className="px-6 py-4">Amount</th>
                                                <th className="px-6 py-4">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-700">
                                            {orders.map((order) => (
                                                <tr key={order.id} className="hover:bg-gray-700/30 transition-colors">
                                                    <td className="px-6 py-4 font-mono text-sm text-gray-300">{order.orderNumber || order.id}</td>
                                                    <td className="px-6 py-4 font-medium text-white">
                                                        {courses.find(c => c.id === order.courseId)?.title || `Course #${order.courseId}`}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        {new Date(order.createdAt).toLocaleDateString()}
                                                    </td>
                                                    <td className="px-6 py-4 font-mono text-gray-300">
                                                        ${order.amount}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'PAID'
                                                            ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                                            : 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                                            }`}>
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="p-12 text-center text-gray-500">
                                    目前沒有訂單紀錄
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
