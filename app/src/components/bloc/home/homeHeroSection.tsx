"use client";

import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import { Sparkles } from "lucide-react";

function HeroCard({ value, title }: { value: string; title: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <div className="group relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-[#0A0A0A]/80 p-6 text-center backdrop-blur-sm transition-all hover:border-orange-500/50 hover:bg-zinc-50/90 dark:hover:bg-zinc-900/90 hover:shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]">
                <div className="mb-1 text-3xl font-bold text-orange-500 group-hover:scale-110 transition-transform duration-300">
                    {value}
                </div>
                <div className="text-sm font-medium text-zinc-600 dark:text-zinc-500 group-hover:text-zinc-800 dark:group-hover:text-zinc-400">
                    {title}
                </div>
            </div>
        </motion.div>
    );
}

function HeroText() {
    return (
        <div className="relative z-10 flex flex-col items-center text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                </span>
                <span>مرحباً بك في عدسة</span>
                <Sparkles className="h-4 w-4" />
            </div>

            <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white md:text-7xl lg:text-8xl leading-tight">
                اكتشف <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-400 dark:to-orange-600">فن</span>
                <br />
                التصوير الفوتوغرافي
            </h1>

            <div className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400 md:text-xl h-12 flex items-center justify-center">
                <ReactTyped
                    startWhenVisible
                    strings={[
                        "انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك.",
                    ]}
                    typeSpeed={40}
                />
            </div>
        </div>
    );
}

export function HomeHeroSection() {
    const heroStats = [
        { id: 1, value: "+50", label: "مقالة" },
        { id: 2, value: "+10 ألف", label: "قارئ" },
        { id: 3, value: "4", label: "تصنيفات" },
        { id: 4, value: "6", label: "كاتب" },
    ];

    return (
        <section className="relative w-full h-[50rem] overflow-hidden bg-white dark:bg-black flex flex-col items-center justify-center" dir="rtl">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[100px]"></div>

            <div className="container relative z-10 mx-auto px-4 flex flex-col items-center">
                <HeroText />

                <div className="mt-20 w-full max-w-4xl px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {heroStats.map((stat) => (
                            <HeroCard
                                key={stat.id}
                                value={stat.value}
                                title={stat.label}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}