import Link from "next/link";
import { ArrowRight, Code2, Trophy, Rocket, Facebook, Instagram, Youtube, MessageCircle, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0b1120] py-24 text-white lg:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10"></div>

        <div className="container relative mx-auto px-4 text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-sm font-medium text-blue-300 backdrop-blur-sm">
            <span className="mr-2 flex h-2 w-2 rounded-full bg-blue-400"></span>
            New Courses Available
          </div>

          <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-white to-blue-200 md:text-7xl">
            Master Software Engineering
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-xl text-slate-400 md:text-2xl">
            Stop watching tutorials. Start building. Join Waterball Software Academy and level up your coding skills through hands-on practice.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="group flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 hover:scale-105 hover:shadow-blue-600/40"
            >
              Browse Courses
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/register"
              className="rounded-full border border-slate-700 bg-slate-800/50 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-slate-800 hover:border-slate-600"
            >
              Join for Free
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#0b1120]">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl">Why Choose WSA Lite?</h2>
            <p className="text-lg text-slate-400">Everything you need to go from junior to senior developer.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-900/20 hover:border-blue-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-colors group-hover:bg-blue-500 group-hover:text-white">
                <Code2 className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">Hands-on Practice</h3>
              <p className="text-slate-400 leading-relaxed">Don't just watch. Build real projects and solve real problems with our interactive learning environment.</p>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-900/20 hover:border-purple-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 transition-colors group-hover:bg-purple-500 group-hover:text-white">
                <Trophy className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">Gamified Learning</h3>
              <p className="text-slate-400 leading-relaxed">Earn XP, level up, and track your progress. Learning shouldn't be boring—it should be an adventure.</p>
            </div>

            <div className="group rounded-2xl border border-slate-800 bg-[#1e293b] p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-900/20 hover:border-indigo-500/30">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 transition-colors group-hover:bg-indigo-500 group-hover:text-white">
                <Rocket className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">Career Growth</h3>
              <p className="text-slate-400 leading-relaxed">Get the skills you need to land your dream job in tech. We focus on what the industry actually demands.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#0b1120]">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-16 text-center text-white shadow-2xl shadow-blue-900/20 md:px-12 md:py-20">
            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-blue-500 opacity-50 blur-3xl"></div>
            <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-indigo-500 opacity-50 blur-3xl"></div>

            <div className="relative">
              <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">Ready to start your journey?</h2>
              <p className="mx-auto mb-10 max-w-xl text-blue-100 text-lg">
                Join thousands of students who are already learning with WSA Lite.
              </p>
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-blue-600 shadow-lg transition-all hover:bg-blue-50 hover:scale-105"
              >
                Get Started Today
                <ArrowRight className="h-5 w-5" />
              </Link>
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
