"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const formSchema = z.object({
    email: z.string().email({
        message: "الرجاء إدخال بريد إلكتروني صحيح",
    }),
});

export default function HomeBeWithUs() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log(values);
    }

    return (
        <section className="bg-white dark:bg-black py-24" dir="rtl">
            <div className="container mx-auto px-4 md:px-6">
                <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2.5rem] bg-zinc-50 dark:bg-[#0A0A0A] border border-zinc-200 dark:border-zinc-800 p-8 sm:p-16 text-center shadow-2xl">

                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-[600px] bg-orange-500/5 dark:bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="relative z-10 flex flex-col items-center">
                        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-orange-500 shadow-[0_8px_30px_rgb(249,115,22,0.3)]">
                            <Mail className="h-10 w-10 text-white" />
                        </div>

                        <h2 className="mb-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl lg:text-5xl">
                            اشترك في <span className="text-orange-500">نشرتنا الإخبارية</span>
                        </h2>
                        <p className="mb-10 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
                            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
                        </p>

                        <form onSubmit={form.handleSubmit(onSubmit)} className="w-full max-w-xl">
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <div className="relative flex-1">
                                    <input
                                        {...form.register("email")}
                                        type="email"
                                        placeholder="أدخل بريدك الإلكتروني"
                                        className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 px-6 py-4 text-zinc-900 dark:text-white placeholder:text-zinc-500 dark:placeholder:text-zinc-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all font-sans"
                                    />
                                    {form.formState.errors.email && (
                                        <p className="mt-2 text-right text-sm text-red-500">
                                            {form.formState.errors.email.message}
                                        </p>
                                    )}
                                </div>
                                <button
                                    type="submit"
                                    className="rounded-2xl bg-orange-500 px-8 py-4 font-bold text-white transition-all hover:bg-orange-600 hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.5)] active:scale-95 disabled:opacity-50"
                                    disabled={form.formState.isSubmitting}
                                >
                                    {form.formState.isSubmitting ? "جاري الاشتراك..." : "اشترك الآن"}
                                </button>
                            </div>
                        </form>

                        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
                            <div className="flex -space-x-3 space-x-reverse">
                                {[
                                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=64&h=64",
                                    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=64&h=64",
                                    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=64&h=64",
                                ].map((src, i) => (
                                    <img
                                        key={i}
                                        src={src}
                                        alt="Member"
                                        className="h-8 w-8 rounded-full border-2 border-white dark:border-[#0A0A0A] object-cover"
                                    />
                                ))}
                            </div>
                            <p>انضم لـ <span className="font-bold text-zinc-900 dark:text-white">+10,000</span> مصور</p>
                            <span className="hidden h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700 sm:block" />
                            <p>بدون إزعاج</p>
                            <span className="hidden h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700 sm:block" />
                            <p>إلغاء الاشتراك في أي وقت</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
