import { ArrowLeft, Clock, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const POSTS = [
    {
        "id": 1,
        "slug": "mastering-golden-hour-photography",
        "title": "إتقان تصوير الساعة الذهبية: دليل شامل",
        "excerpt": "تعلم كيفية التقاط صور مذهلة خلال الساعة الذهبية مع نصائح احترافية حول الإضاءة والتكوين.",
        "category": "إضاءة",
        "author": {
            "name": "سالم أحمد",
            "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
            "role": "مصور محترف"
        },
        "image": "https://images.unsplash.com/photo-1500835556837-99ac94a94552?w=800&h=400&fit=crop",
        "date": "2026-01-15",
        "readTime": "8 دقائق للقراءة",
        "featured": true,
        "tags": ["إضاءة", "الساعة الذهبية", "تصوير خارجي"]
    },
    {
        "id": 2,
        "slug": "portrait-photography-secrets",
        "title": "أسرار تصوير البورتريه: كيف تلتقط روح الشخصية",
        "excerpt": "اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية.",
        "category": "بورتريه",
        "author": {
            "name": "محمد علي",
            "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
            "role": "مصور بورتريه"
        },
        "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
        "date": "2026-01-12",
        "readTime": "6 دقائق للقراءة",
        "featured": true,
        "tags": ["بورتريه", "تصوير أشخاص", "إضاءة طبيعية"]
    },
    {
        "id": 3,
        "slug": "landscape-photography-guide",
        "title": "دليل تصوير المناظر الطبيعية: من المبتدئ إلى المحترف",
        "excerpt": "استكشف تقنيات تصوير المناظر الطبيعية الخلابة وكيفية التقاط جمال الطبيعة بعدستك.",
        "category": "مناظر طبيعية",
        "author": {
            "name": "إبراهيم حسن",
            "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
            "role": "مصور طبيعة"
        },
        "image": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
        "date": "2026-01-10",
        "readTime": "10 دقائق للقراءة",
        "featured": true,
        "tags": ["مناظر طبيعية", "تصوير خارجي", "طبيعة"]
    }
];

export default function HomeBlogSection() {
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
                                مميز
                            </div>
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                            مقالات مختارة
                        </h2>
                        <p className="text-lg text-zinc-600 dark:text-zinc-400">
                            محتوى منتقى لبدء رحلة تعلمك
                        </p>
                    </div>

                    <Link
                        to="/blog"
                        className="group flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-orange-700 hover:pr-8"
                    >
                        عرض الكل
                        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                    </Link>
                </div>

                <div className="flex flex-col gap-10">
                    {POSTS.map((post) => (
                        <div key={post.id} className="group relative overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0A0A0A] transition-all duration-500 hover:border-orange-500/50 hover:shadow-[0_0_50px_-12px_rgba(249,115,22,0.4)]">
                            <div className="grid gap-0 lg:grid-cols-2">
                                <div className="relative min-h-[300px] overflow-hidden lg:min-h-full">
                                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                                    <div className="absolute right-6 top-6 z-20 flex items-center gap-1.5 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                                        <Sparkles className="h-3.5 w-3.5 fill-white" />
                                        مميز
                                    </div>
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />
                                </div>

                                <div className="relative z-10 flex flex-col justify-center p-8 sm:p-12 lg:p-16">
                                    <div className="mb-6 flex items-center gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                                        <span className="rounded-full bg-zinc-200 dark:bg-zinc-800 px-3 py-1 text-orange-500">
                                            {post.category}
                                        </span>
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4" />
                                            <span>{post.readTime}</span>
                                        </div>
                                    </div>

                                    <h3 className="mb-4 text-2xl font-bold leading-tight text-zinc-900 dark:text-white md:text-3xl lg:text-4xl">
                                        {post.title}
                                    </h3>

                                    <p className="mb-8 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 line-clamp-3">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 pt-8">
                                        <div className="flex items-center gap-3">
                                            <div className="h-10 w-10 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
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
                                                    {post.date}
                                                </span>
                                            </div>
                                        </div>

                                        <Link to={`/blog/${post.slug}`} className="flex items-center gap-2 text-sm font-medium text-orange-500 transition-colors group-hover:text-orange-400">
                                            اقرأ المقال
                                            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}