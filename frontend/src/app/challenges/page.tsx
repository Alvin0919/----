export default function ChallengesPage() {
    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center p-4">
            <div className="text-center space-y-6 max-w-lg">
                <div className="w-24 h-24 bg-[#fbbf24] rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-12 h-12 text-black"
                    >
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                        <polyline points="14 2 14 8 20 8" />
                        <path d="M12 18v-6" />
                        <path d="M8 15h8" />
                    </svg>
                </div>

                <h1 className="text-4xl md:text-5xl font-bold text-[#fbbf24]">
                    挑戰題庫
                </h1>

                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-white">
                        Coming Soon
                    </h2>
                    <p className="text-gray-400 text-lg">
                        此功能尚在規劃中，敬請期待！
                    </p>
                </div>

                <div className="pt-8">
                    <div className="h-1 w-32 bg-gray-800 mx-auto rounded-full overflow-hidden">
                        <div className="h-full bg-[#fbbf24] w-1/2 animate-[shimmer_2s_infinite]"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
