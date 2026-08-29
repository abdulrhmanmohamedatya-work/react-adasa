import React from 'react';
import { ArrowLeft, Calendar, Clock, Sparkles, BookOpenText, Tag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import postsData from '../../public/posts.json';

type Post = {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    author: {
        name: string;
        avatar: string;
        role: string;
    };
    image: string;
    date: string;
    readTime: string;
    featured: boolean;
    tags: string[];
};

const parseContent = (content: string) => {
    return content
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
            if (block.startsWith('## ')) {
                return { type: 'heading', text: block.replace(/^##\s*/, '') };
            }

            return { type: 'paragraph', text: block.replace(/\n/g, ' ') };
        });
};

const Details = () => {
    const { slug } = useParams<{ slug: string }>();
    const post = (postsData.posts as Post[]).find((item) => item.slug === slug);

    React.useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [slug]);

    if (!post) {
        return (
            <main className="min-h-[60vh] bg-zinc-50 dark:bg-black px-4 py-20" dir="rtl">
                <div className="mx-auto max-w-xl rounded-[2rem] border border-zinc-200 bg-white p-10 text-center shadow-sm dark:border-zinc-800 dark:bg-[#0A0A0A]">
                    <p className="mb-3 text-sm font-medium text-orange-500">المقال غير موجود</p>
                    <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">عذراً، لم نتمكن من العثور على هذا المقال</h1>
                    <Link
                        to="/blog"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-orange-600"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        العودة إلى المدونة
                    </Link>
                </div>
            </main>
        );
    }

    const relatedPosts = (postsData.posts as Post[])
        .filter((item) => item.slug !== post.slug && item.category === post.category)
        .slice(0, 3);

    const blocks = parseContent(post.content);

    return (
        <main className="bg-zinc-50 pb-20 pt-6 dark:bg-black" dir="rtl">
            <section className="mx-auto max-w-7xl px-4 md:px-6">
                <div className="mb-8 flex items-center justify-between gap-4">
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 transition hover:border-orange-500 hover:text-orange-500 dark:border-zinc-800 dark:bg-[#0A0A0A] dark:text-zinc-200"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        العودة إلى المدونة
                    </Link>
                    {post.featured && (
                        <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-500 ring-1 ring-orange-500/20">
                            <Sparkles className="h-3.5 w-3.5 fill-orange-500" />
                            مقال مميز
                        </span>
                    )}
                </div>

                <div className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-[0_20px_60px_-20px_rgba(0,0,0,0.14)] dark:border-zinc-800 dark:bg-[#0A0A0A]">
                    <div className="relative h-[320px] md:h-[420px]">
                        <img src={post.image} alt={post.title} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                            <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-white/90">
                                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium ring-1 ring-white/20 backdrop-blur-sm">
                                    {post.category}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Calendar className="h-4 w-4 text-orange-300" />
                                    {post.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <Clock className="h-4 w-4 text-orange-300" />
                                    {post.readTime}
                                </span>
                            </div>
                            <h1 className="max-w-4xl text-3xl font-black leading-tight text-white md:text-5xl">
                                {post.title}
                            </h1>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto mt-12 max-w-7xl px-4 md:px-6">
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
                    <article className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-[#0A0A0A] md:p-8 lg:p-10">
                        <div className="mb-8 flex items-center gap-3 border-b border-zinc-200 pb-6 dark:border-zinc-800">
                            <div className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-orange-500/20">
                                <img src={post.author.avatar} alt={post.author.name} className="h-full w-full object-cover" />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-zinc-900 dark:text-white">{post.author.name}</p>
                                <p className="text-xs text-zinc-500">{post.author.role}</p>
                            </div>
                        </div>

                        <p className="mb-8 text-lg leading-9 text-zinc-600 dark:text-zinc-300">{post.excerpt}</p>

                        <div className="space-y-7 text-zinc-700 dark:text-zinc-200">
                            {blocks.map((block, index) => {
                                if (block.type === 'heading') {
                                    return (
                                        <h2
                                            key={`${block.text}-${index}`}
                                            className="mt-10 text-2xl font-black text-zinc-900 dark:text-white"
                                        >
                                            {block.text}
                                        </h2>
                                    );
                                }

                                return (
                                    <p
                                        key={`${block.text}-${index}`}
                                        className="text-lg leading-9 text-zinc-700 dark:text-zinc-300"
                                    >
                                        {block.text}
                                    </p>
                                );
                            })}
                        </div>
                    </article>

                    <aside className="space-y-6">
                        <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0A0A0A]">
                            <div className="mb-4 flex items-center gap-2 text-orange-500">
                                <BookOpenText className="h-5 w-5" />
                                <p className="text-sm font-bold">ملخص سريع</p>
                            </div>
                            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-300">
                                <li className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                                    <span>الفئة</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">{post.category}</span>
                                </li>
                                <li className="flex items-center justify-between gap-3 border-b border-zinc-100 pb-3 dark:border-zinc-800">
                                    <span>المدة</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">{post.readTime}</span>
                                </li>
                                <li className="flex items-center justify-between gap-3">
                                    <span>التاريخ</span>
                                    <span className="font-bold text-zinc-900 dark:text-white">{post.date}</span>
                                </li>
                            </ul>
                        </div>

                        <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0A0A0A]">
                            <div className="mb-4 flex items-center gap-2 text-orange-500">
                                <Tag className="h-5 w-5" />
                                <p className="text-sm font-bold">الوسوم</p>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-medium text-orange-500 ring-1 ring-orange-500/20"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {relatedPosts.length > 0 && (
                            <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#0A0A0A]">
                                <p className="mb-5 text-sm font-bold text-zinc-900 dark:text-white">مقالات ذات صلة</p>
                                <div className="space-y-4">
                                    {relatedPosts.map((item) => (
                                        <Link
                                            key={item.slug}
                                            to={`/blog/${item.slug}`}
                                            className="group block rounded-2xl border border-zinc-200 p-3 transition hover:border-orange-500/50 hover:bg-orange-50 dark:border-zinc-800 dark:hover:bg-orange-500/5"
                                        >
                                            <div className="mb-2 overflow-hidden rounded-xl">
                                                <img src={item.image} alt={item.title} className="h-28 w-full object-cover transition duration-300 group-hover:scale-105" />
                                            </div>
                                            <p className="text-sm font-bold leading-6 text-zinc-900 dark:text-white">{item.title}</p>
                                            <div className="mt-2 flex items-center gap-2 text-[11px] text-zinc-500">
                                                <Clock className="h-3.5 w-3.5 text-orange-500" />
                                                {item.readTime}
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>
                </div>
            </section>
        </main>
    );
};

export default Details;
