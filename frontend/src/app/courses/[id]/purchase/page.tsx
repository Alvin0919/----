"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCourseById, createOrder, Course } from "@/services/api";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function PurchasePage() {
    const params = useParams();
    const router = useRouter();
    const [course, setCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [creatingOrder, setCreatingOrder] = useState(false);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const data = await getCourseById(Number(params.id));
                setCourse(data);
            } catch (error) {
                console.error("Failed to fetch course:", error);
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchCourse();
        }
    }, [params.id]);

    const handleCreateOrder = async () => {
        if (!course) return;

        setCreatingOrder(true);
        try {
            const order = await createOrder(course.id);
            router.push(`/orders/${order.id}/pay`);
        } catch (error) {
            console.error("Failed to create order:", error);
            alert("Failed to create order. Please try again.");
        } finally {
            setCreatingOrder(false);
        }
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Loading...</div>;
    if (!course) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Course not found</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-3xl mx-auto">
                <Link href={`/courses/${course.id}`} className="inline-flex items-center text-gray-400 hover:text-white mb-8">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    返回課程
                </Link>

                <h1 className="text-3xl font-bold text-white mb-2">課程購買</h1>
                <p className="text-gray-400 mb-8">確認課程資訊和價格</p>

                <div className="bg-[#1e293b] rounded-xl border border-gray-700 overflow-hidden mb-8">
                    <div className="p-6 border-b border-gray-700">
                        <h2 className="text-lg font-bold text-white mb-4">課程資訊</h2>
                        <div className="bg-gray-800/50 rounded-lg p-4">
                            <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                            <p className="text-gray-400">{course.description}</p>
                        </div>
                    </div>

                    <div className="p-6 border-b border-gray-700">
                        <h2 className="text-lg font-bold text-white mb-4">課程大綱</h2>
                        <div className="bg-gray-800/50 rounded-lg p-4 space-y-4">
                            <div>
                                <h4 className="text-white font-bold mb-1">1. 第一章：開發環境與工具</h4>
                                <ul className="list-disc list-inside text-gray-400 text-sm ml-2">
                                    <li>課程介紹與準備環境</li>
                                    <li>IDE 設定與快捷鍵</li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="text-white font-bold mb-1">2. 第二章：物件導向設計原則</h4>
                                <ul className="list-disc list-inside text-gray-400 text-sm ml-2">
                                    <li>SOLID 原則概述</li>
                                    <li>單一職責原則深入探討</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 flex items-center justify-between bg-gray-800/30">
                        <span className="text-gray-400 font-bold">課程價格</span>
                        <div className="text-right">
                            <span className="block text-gray-500 line-through text-sm">NT$ {Math.round(course.price * 1.5).toLocaleString()}</span>
                            <span className="text-3xl font-bold text-white">NT$ {course.price.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                <button
                    onClick={handleCreateOrder}
                    disabled={creatingOrder}
                    className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white text-lg font-bold py-4 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                    {creatingOrder ? "處理中..." : "前往付款"}
                </button>
            </div>
        </div>
    );
}
