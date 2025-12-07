"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getOrderById, payOrder, Order } from "@/services/api";
import { CreditCard, Smartphone, Wallet } from "lucide-react";

export default function PaymentPage() {
    const params = useParams();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [processing, setProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("credit_card");
    const [error, setError] = useState("");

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

    const handlePayment = async () => {
        if (!order) return;

        setProcessing(true);
        setError(""); // Clear previous errors

        try {
            await payOrder(order.id, order.courseId);
            console.log("Payment successful, redirecting to success page. Order ID:", order.id);
            router.push(`/orders/${order.id}/success`);
            // Don't reset processing - we're navigating away
        } catch (error) {
            console.error("Payment failed:", error);
            const errorMessage = error instanceof Error ? error.message : "Payment failed. Please try again.";
            setError(errorMessage);
            setProcessing(false); // Only reset processing on error
        }
    };

    if (loading) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Loading...</div>;
    if (!order) return <div className="min-h-screen bg-[#0b1120] text-white flex items-center justify-center">Order not found</div>;

    return (
        <div className="min-h-screen bg-[#0b1120] p-8">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-bold text-white mb-8">選擇付款方式</h1>

                {error && (
                    <div className="bg-red-500/10 border border-red-500 text-red-500 p-4 rounded-xl mb-6">
                        {error}
                    </div>
                )}

                <div className="space-y-4 mb-8">
                    {/* Credit Card */}
                    <label className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "credit_card"
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-gray-700 bg-[#1e293b] hover:border-gray-600"
                        }`}>
                        <div className="flex items-center gap-4">
                            <input
                                type="radio"
                                name="payment"
                                value="credit_card"
                                checked={paymentMethod === "credit_card"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-5 h-5 text-blue-600"
                            />
                            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                                <CreditCard className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-white font-bold">信用卡</p>
                                <p className="text-gray-400 text-sm">Visa, MasterCard, JCB</p>
                            </div>
                        </div>
                    </label>

                    {/* Bank Transfer */}
                    <label className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "bank_transfer"
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-gray-700 bg-[#1e293b] hover:border-gray-600"
                        }`}>
                        <div className="flex items-center gap-4">
                            <input
                                type="radio"
                                name="payment"
                                value="bank_transfer"
                                checked={paymentMethod === "bank_transfer"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-5 h-5 text-blue-600"
                            />
                            <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
                                <Wallet className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-white font-bold">銀行轉帳</p>
                                <p className="text-gray-400 text-sm">轉帳後需等待 1-3 個工作天</p>
                            </div>
                        </div>
                    </label>

                    {/* LINE Pay */}
                    <label className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "line_pay"
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-gray-700 bg-[#1e293b] hover:border-gray-600"
                        }`}>
                        <div className="flex items-center gap-4">
                            <input
                                type="radio"
                                name="payment"
                                value="line_pay"
                                checked={paymentMethod === "line_pay"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-5 h-5 text-blue-600"
                            />
                            <div className="p-2 bg-green-100 rounded-lg text-green-600">
                                <Smartphone className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-white font-bold">LINE Pay</p>
                                <p className="text-gray-400 text-sm">使用 LINE Pay 快速付款</p>
                            </div>
                        </div>
                    </label>

                    {/* Apple Pay */}
                    <label className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === "apple_pay"
                        ? "border-blue-500 bg-blue-500/10"
                        : "border-gray-700 bg-[#1e293b] hover:border-gray-600"
                        }`}>
                        <div className="flex items-center gap-4">
                            <input
                                type="radio"
                                name="payment"
                                value="apple_pay"
                                checked={paymentMethod === "apple_pay"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-5 h-5 text-blue-600"
                            />
                            <div className="p-2 bg-gray-100 rounded-lg text-black">
                                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.62 4.37-1.62.89.05 2.59.47 3.54 1.57-3.18 1.68-2.6 6.04.56 7.36-.65 1.72-1.61 3.4-2.55 4.92zM13 5.25c.61-1.44.25-2.97-.92-4.25-1.29 1.55-1.02 3.06-.47 4.38 1.44.11 2.68-1.55 1.39-.13z" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-white font-bold">Apple Pay</p>
                                <p className="text-gray-400 text-sm">使用 Apple Pay 快速付款</p>
                            </div>
                        </div>
                    </label>
                </div>

                <div className="flex items-center justify-between mb-8">
                    <span className="text-xl font-bold text-white">總計</span>
                    <span className="text-3xl font-bold text-white">NT$ {order.amount.toLocaleString()}</span>
                </div>

                <div className="flex flex-col items-end gap-2">
                    <button
                        onClick={handlePayment}
                        disabled={processing}
                        className="w-48 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white text-lg font-bold py-3 rounded-lg transition-colors"
                    >
                        {processing ? "處理中..." : "確認付款"}
                    </button>
                    <p className="text-gray-500 text-sm">
                        訂單編號: {order.orderNumber || order.id}
                    </p>
                </div>
            </div>
        </div>
    );
}
