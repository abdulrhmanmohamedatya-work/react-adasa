"use client";

import { Aperture, Camera, Mountain, Sliders, User } from "lucide-react";
import { Link } from "react-router-dom";

const CATEGORIES = [
    {
        id: 1,
        name: "إضاءة",
        count: 3,
        icon: Aperture,
    },
    {
        id: 2,
        name: "بورتريه",
        count: 3,
        icon: User,
    },
    {
        id: 3,
        name: "مناظر طبيعية",
        count: 2,
        icon: Mountain,
    },
    {
        id: 4,
        name: "تقنيات",
        count: 5,
        icon: Sliders,
    },
    {
        id: 5,
        name: "معدات",
        count: 3,
        icon: Camera,
    },
];

export default function HomeNew() {
    return (
        <section className="bg-white dark:bg-black py-24" dir="rtl">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16 flex flex-col items-center justify-center text-center">
                    <div className="mb-4 flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500">
                        <span className="relative flex h-2 w-2 ml-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                        </span>
                        التصنيفات
                    </div>
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                        استكشف حسب الموضوع
                    </h2>
                    <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
                        اعثر على محتوى مصمم حسب اهتماماتك ومستواك في التصوير
                    </p>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {CATEGORIES.map((category) => {
                        const Icon = category.icon;
                        return (
                            <Link
                                key={category.id}
                                to={`/category/${category.id}`}
                                className="group relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0A0A0A] p-8 text-center transition-all duration-500 hover:border-orange-500 hover:bg-orange-500 hover:shadow-[0_0_40px_-10px_rgba(249,115,22,0.5)]"
                            >
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-500 transition-all duration-500 group-hover:scale-110 group-hover:bg-white/20 group-hover:text-white">
                                    <Icon className="h-8 w-8" />
                                </div>

                                <h3 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white transition-colors duration-300 group-hover:text-white">
                                    {category.name}
                                </h3>

                                <p className="text-sm font-medium text-zinc-500 transition-colors duration-300 group-hover:text-orange-100">
                                    {category.count} مقالة
                                </p>

                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
