"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getOrderById, Order } from "@/services/api";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
    const params = useParams();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await getOrderById(Number(params.orderId));
                setOrder(data);
            } catch (error) {
                console.error("Failed to fetch order:", error);
            } finally {
                setLoading(false);
            }
        };

        if (params.orderId) {
            fetchOrder();
        }
    }, [params.orderId]);

    if (loading) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Loading...</div>;
    if (!order) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Order not found</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] flex items-center justify-center p-8">
            <div className="bg-[#1e293b] rounded-2xl p-12 max-w-md w-full text-center border border-gray-700">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-500" />
                </div>

                <h1 className="text-2xl font-bold text-white mb-2">付款成功！</h1>
                <p className="text-gray-400 mb-8">感謝您的購買，您現在可以開始學習了。</p>

                <div className="bg-gray-800/50 rounded-lg p-4 mb-8 text-left">
                    <p className="text-gray-400 text-sm mb-1">訂單編號</p>
                    <p className="text-white font-mono">{order.orderNumber || order.id}</p>

                    <div className="my-3 border-t border-gray-700"></div>

                    <p className="text-gray-400 text-sm mb-1">付款金額</p>
                    <p className="text-white font-bold text-xl">NT$ {order.amount.toLocaleString()}</p>
                </div>

                <Link
                    href={`/courses/${order.courseId}`}
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white text-lg font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                    開始課程 <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        </div>
    );
}
