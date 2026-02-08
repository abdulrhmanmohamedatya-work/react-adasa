"use client";

import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowLeft, Clock, Calendar, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import postsData from "../../../../public/posts.json";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

type Post = {
    id: number;
    slug: string;
    title: string;
    excerpt: string;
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

const POSTS_PER_PAGE = 6;

export default function BlogSearchSection() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    const allPosts: Post[] = postsData.posts;
    const categories = ["الكل", ...Array.from(new Set(allPosts.map((post) => post.category)))];

    const filteredPosts = useMemo(() => {
        return allPosts.filter((post) => {
            const matchesSearch =
                post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory && selectedCategory !== "الكل" ? post.category === selectedCategory : true;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory, allPosts]);

    const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
    const currentPosts = filteredPosts.slice(
        (currentPage - 1) * POSTS_PER_PAGE,
        currentPage * POSTS_PER_PAGE
    );

    const handleCategoryClick = (category: string) => {
        if (category === "الكل") {
            setSelectedCategory(null);
        } else {
            setSelectedCategory(category);
        }
        setCurrentPage(1);
        setIsFilterOpen(false);
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
    };

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toArabicNumerals = (num: number): string => {
        const arabicNumerals = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
        return num
            .toString()
            .split("")
            .map((digit) => arabicNumerals[parseInt(digit, 10)])
            .join("");
    };

    return (
        <section className="bg-zinc-50 dark:bg-black py-16" dir="rtl">
            <div className="container mx-auto px-4 md:px-6">

                <div className="mb-12 sticky top-20 z-30 bg-zinc-50/80 dark:bg-black/80 backdrop-blur-md py-4 transition-all">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="relative w-full md:max-w-md">
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400">
                                <Search className="h-5 w-5" />
                            </div>
                            <input
                                type="text"
                                placeholder="ابحث في المقالات..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0A0A0A] py-3 pr-11 pl-4 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all shadow-sm"
                            />
                        </div>

                        <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${(category === "الكل" && !selectedCategory) || category === selectedCategory
                                        ? "bg-orange-500 text-white shadow-lg shadow-orange-500/25"
                                        : "bg-white dark:bg-[#0A0A0A] text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:border-orange-500/50 hover:text-orange-500"
                                        }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>

                        <div className="md:hidden flex justify-between items-center">
                            <span className="text-sm text-zinc-500 font-medium">عرض {toArabicNumerals(filteredPosts.length)} مقالات</span>
                            <button
                                onClick={() => setIsFilterOpen(!isFilterOpen)}
                                className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0A0A0A] px-4 py-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors hover:border-orange-500"
                            >
                                <Filter className="h-4 w-4" />
                                تصفية
                            </button>
                        </div>
                    </div>

                    <AnimatePresence>
                        {isFilterOpen && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="md:hidden mt-4 overflow-hidden"
                            >
                                <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0A0A0A] p-4 shadow-xl">
                                    <div className="flex w-full justify-between items-center mb-2">
                                        <span className="text-sm font-bold text-zinc-900 dark:text-white">التصنيفات</span>
                                        <button onClick={() => setIsFilterOpen(false)} className="text-zinc-400 hover:text-red-500">
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                    {categories.map((category) => (
                                        <button
                                            key={category}
                                            onClick={() => handleCategoryClick(category)}
                                            className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${(category === "الكل" && !selectedCategory) || category === selectedCategory
                                                ? "bg-orange-500 text-white"
                                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
                                                }`}
                                        >
                                            {category}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {currentPosts.length > 0 ? (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
                        {currentPosts.map((post) => (
                            <Link
                                key={post.id}
                                to={`/blog/${post.slug}`}
                                className="group flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0A0A0A] transition-all duration-300 hover:border-orange-500/30 hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.15)]"
                                dir="rtl"
                            >
                                <div className="relative h-60 w-full overflow-hidden">
                                    <div className="absolute top-4 right-4 z-10 rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-medium text-white ring-1 ring-white/20">
                                        {post.category}
                                    </div>
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <div className="mb-4 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-3.5 w-3.5 text-orange-500" />
                                            <span>{post.readTime}</span>
                                        </div>
                                        <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                                        <div className="flex items-center gap-1">
                                            <Calendar className="h-3.5 w-3.5 text-orange-500" />
                                            <span>{post.date}</span>
                                        </div>
                                    </div>

                                    <h3 className="mb-3 text-xl font-bold leading-tight text-zinc-900 dark:text-white transition-colors duration-300 group-hover:text-orange-500">
                                        {post.title}
                                    </h3>

                                    <p className="mb-6 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                        {post.excerpt}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 pt-6">
                                        <div className="flex items-center gap-3">
                                            <div className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-white dark:ring-zinc-900 bg-zinc-200 dark:bg-zinc-800">
                                                <img
                                                    src={post.author.avatar}
                                                    alt={post.author.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold text-zinc-900 dark:text-white">
                                                    {post.author.name}
                                                </span>
                                                <span className="text-[10px] text-zinc-500">
                                                    {post.author.role}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 dark:bg-orange-500/10 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white">
                                            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="mb-4 rounded-full bg-zinc-100 dark:bg-zinc-900 p-6">
                            <Search className="h-10 w-10 text-zinc-400" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white">لا توجد نتائج</h3>
                        <p className="mt-2 text-zinc-500">للاسف لم نجد أي تطابق لبحثك. جرب كلمات مختلفة.</p>
                        <button
                            onClick={() => { setSearchQuery(""); setSelectedCategory(null); setCurrentPage(1); }}
                            className="mt-6 text-orange-500 font-medium hover:underline"
                        >
                            مسح جميع المرشحات
                        </button>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="mt-12 flex justify-center dir-ltr">
                        <Pagination className="dir-ltr">
                            <PaginationContent>
                                <PaginationItem>
                                    {currentPage > 1 ? (
                                        <PaginationPrevious
                                            href="#"
                                            onClick={(e) => { e.preventDefault(); handlePageChange(currentPage - 1); }}
                                            className="cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 border-none"
                                        />
                                    ) : (
                                        <span className="flex items-center gap-1 px-2.5 py-2 text-zinc-400 opacity-50 cursor-not-allowed">
                                            <span className="hidden sm:block">السابق</span>
                                        </span>
                                    )}
                                </PaginationItem>

                                {[...Array(totalPages)].map((_, index) => {
                                    const page = index + 1;
                                    if (
                                        page === 1 ||
                                        page === totalPages ||
                                        (page >= currentPage - 1 && page <= currentPage + 1)
                                    ) {
                                        return (
                                            <PaginationItem key={page}>
                                                <PaginationLink
                                                    href="#"
                                                    isActive={currentPage === page}
                                                    onClick={(e) => { e.preventDefault(); handlePageChange(page); }}
                                                    className={`cursor-pointer w-9 h-9 font-bold rounded-full transition-all ${currentPage === page
                                                        ? "bg-orange-500 text-white hover:bg-orange-600 hover:text-white shadow-lg shadow-orange-500/30 border-none"
                                                        : "bg-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                                        }`}
                                                >
                                                    {toArabicNumerals(page)}
                                                </PaginationLink>
                                            </PaginationItem>
                                        );
                                    } else if (
                                        page === currentPage - 2 ||
                                        page === currentPage + 2
                                    ) {
                                        return (
                                            <PaginationItem key={page}>
                                                <PaginationEllipsis className="text-zinc-400" />
                                            </PaginationItem>
                                        );
                                    }
                                    return null;
                                })}

                                <PaginationItem>
                                    {currentPage < totalPages ? (
                                        <PaginationNext
                                            href="#"
                                            onClick={(e) => { e.preventDefault(); handlePageChange(currentPage + 1); }}
                                            className="cursor-pointer hover:bg-orange-50 dark:hover:bg-orange-500/10 hover:text-orange-500 border-none"
                                        />
                                    ) : (
                                        <span className="flex items-center gap-1 px-2.5 py-2 text-zinc-400 opacity-50 cursor-not-allowed">
                                            <span className="hidden sm:block">التالي</span>
                                        </span>
                                    )}
                                </PaginationItem>
                            </PaginationContent>
                        </Pagination>
                    </div>
                )}
            </div>
        </section>
    );
}
