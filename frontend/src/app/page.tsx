"use client";

import Link from "next/link";
import { ArrowRight, Code2, Trophy, Rocket, Facebook, Instagram, Youtube, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { getCourses, Course } from "@/services/api";

export default function Home() {
  const [courses, setCourses] = useState<Course[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Course List Section */}
      <section id="courses" className="py-24 bg-[#0b1120] min-h-screen">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-left">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl">
              歡迎來到水球軟體學院
            </h1>
            <p className="max-w-4xl text-lg text-slate-400 leading-relaxed">
              水球軟體學院提供最先進的軟體設計思路教材，並透過線上 Code Review 來帶你掌握進階軟體架構能力。
              <br className="hidden md:block" />
              只要每週投資 5 小時，就能打造不平等的優勢，成為硬核的 Coding 實戰高手。
            </p>
          </div>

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
                      NT$ {course.price.toLocaleString()}
                    </span>
                    <span className="text-sm text-blue-400 font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      View Details →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
            {courses.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500">
                Loading courses...
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#0b1120]">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">為什麼選擇水球軟體學院？</h2>
            <p className="text-lg text-slate-400">從初階到高階，我們提供你所需的一切。</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/20 hover:border-blue-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <Code2 className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">實戰演練</h3>
              <p className="text-slate-400 leading-relaxed">別只是看影片。透過我們的互動式學習環境，實際動手打造專案並解決真實問題。</p>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20 hover:border-purple-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">遊戲化學習</h3>
              <p className="text-slate-400 leading-relaxed">賺取 XP、升級並追蹤你的進度。學習不該枯燥乏味——它應該是一場冒險。</p>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-900/20 hover:border-indigo-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 transition-colors group-hover:bg-indigo-500 group-hover:text-white">
                <Rocket className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">職涯成長</h3>
              <p className="text-slate-400 leading-relaxed">掌握科技業所需的關鍵技能。我們專注於業界真正的需求。</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b1120] text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8 flex items-center justify-center gap-2 text-2xl font-bold text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white text-base">W</div>
            <span>WSA Lite</span>
          </div>

          {/* Social Media Links */}
          <div className="mb-8 flex items-center justify-center gap-6">
            <a
              href="https://line.me/R/ti/p/@180cljxx?oat__id=5828034"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-[#06C755] hover:text-white hover:scale-110"
              aria-label="LINE"
            >
              <LineIcon className="h-5 w-5" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61577878447296"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-[#1877F2] hover:text-white hover:scale-110"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/waterballsa.tw"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-gradient-to-br hover:from-purple-600 hover:via-pink-600 hover:to-orange-500 hover:text-white hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com/@waterball-software-academy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-[#FF0000] hover:text-white hover:scale-110"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a
              href="https://linkgoods.com/wsa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-slate-400 transition-all hover:bg-blue-600 hover:text-white hover:scale-110"
              aria-label="商品連結"
            >
              <ShoppingBag className="h-5 w-5" />
            </a>
          </div>

          <p>&copy; 2023 Waterball Software Academy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function LineIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 10.304c0-5.393-5.373-9.763-12-9.763C5.373.541 0 4.911 0 10.304c0 4.792 4.233 8.803 10.336 9.608.403.088.951.27.951.27s.265.165.156.605c-.045.188-.21.736-.255.897-.135.471-.6 1.843 1.62.99 1.62-.622 8.82-5.196 8.82-5.196 3.06-1.726 4.372-3.95 4.372-7.174zm-16.425 2.79h-1.5v-5.58h1.5v5.58zm3.675 0h-1.5v-3.796l-1.8 2.485h-1.05l-1.8-2.52v3.831h-1.5v-5.58h2.025l1.575 2.206 1.575-2.206h2.025v5.58h-.05zm3.675 0h-3.225v-5.58h3.225v1.275h-1.725v.855h1.725v1.275h-1.725v.9h1.725v1.275zm3.675 0h-3.225v-5.58h3.225v1.275h-1.725v.855h1.725v1.275h-1.725v.9h1.725v1.275z" />
    </svg>
  );
}
