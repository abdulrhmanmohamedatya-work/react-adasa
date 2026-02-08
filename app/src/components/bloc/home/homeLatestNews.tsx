"use client";

import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { Link } from "react-router-dom";

const LATEST_POSTS = [
    {
        id: 6,
        slug: "mobile-photography-tips",
        title: "تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك",
        excerpt: "اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية مع هذه النصائح والتقنيات.",
        category: "معدات",
        author: {
            name: "جمال عبدالله",
            avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face",
            role: "مصور ومراجع تقني"
        },
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop",
        date: "3 يناير 2026",
        readTime: "8 دقائق للقراءة",
    },
    {
        id: 5,
        slug: "photo-composition-rules",
        title: "قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية",
        excerpt: "تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون لإنشاء صور مؤثرة بصرياً.",
        category: "تقنيات",
        author: {
            name: "ليث محمود",
            avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face",
            role: "فنان بصري"
        },
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop",
        date: "5 يناير 2026",
        readTime: "9 دقائق للقراءة",
    },
    {
        id: 4,
        slug: "camera-settings-basics",
        title: "أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي",
        excerpt: "افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم الكامل في صورك.",
        category: "تقنيات",
        author: {
            name: "داود خالد",
            avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face",
            role: "مدرب تصوير"
        },
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop",
        date: "8 يناير 2026",
        readTime: "7 دقائق للقراءة",
    }
];

export default function HomeLatestNews() {
    return (
        <section className="bg-white dark:bg-black py-24" dir="rtl">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center rounded-full bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-500 ring-1 ring-inset ring-orange-500/20">
                                <span className="relative ml-2 flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                                </span>
                                الأحدث
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                            أحدث المقالات
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400">
                            محتوى جديد طازج من المطبعة
                        </p>
                    </div>

                    <Link
                        to="/blog"
                        className="group flex items-center gap-2 text-sm font-semibold text-orange-500 transition-colors hover:text-orange-400"
                    >
                        عرض جميع المقالات
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    </Link>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {LATEST_POSTS.map((post) => (
                        <Link
                            key={post.id}
                            to={`/blog/${post.slug}`}
                            className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0A0A0A] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.3)]"
                        >
                            <div className="relative h-64 w-full overflow-hidden">
                                <div className="absolute top-4 right-4 z-10 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                                    {post.category}
                                </div>
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                />
                            </div>

                            <div className="flex flex-1 flex-col p-6 sm:p-8">
                                <div className="mb-4 flex items-center gap-4 text-xs text-zinc-500">
                                    <div className="flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        <span>{post.readTime}</span>
                                    </div>
                                    <div className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                    <div className="flex items-center gap-1">
                                        <Calendar className="h-3.5 w-3.5" />
                                        <span>{post.date}</span>
                                    </div>
                                </div>

                                <h3 className="mb-3 text-xl font-bold leading-tight text-zinc-900 dark:text-white transition-colors group-hover:text-orange-500">
                                    {post.title}
                                </h3>

                                <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 ring-2 ring-white dark:ring-black">
                                            <img
                                                src={post.author.avatar}
                                                alt={post.author.name}
                                                className="h-full w-full object-cover"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-medium text-zinc-900 dark:text-white">
                                                {post.author.name}
                                            </span>
                                            <span className="text-xs text-zinc-500">
                                                {post.author.role}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-400 transition-all duration-300 group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
                                        <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
