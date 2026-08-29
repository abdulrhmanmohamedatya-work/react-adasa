import { Users } from "lucide-react";
import aboutData from "../../../../public/about.json";

type AboutStat = {
    label: string;
    value: string;
};

type AboutValue = {
    title: string;
    description: string;
};

const AboutHeaderSection = () => {
    const stats = (aboutData as { stats?: AboutStat[] }).stats ?? [];
    const values = (aboutData as { values?: AboutValue[] }).values ?? [];

    return (
        <>
            <section className="relative w-full overflow-hidden bg-white py-24 dark:bg-black md:py-32" dir="rtl">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
                <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 blur-[100px] dark:bg-orange-500/10" />

                <div className="container relative z-10 mx-auto px-4 text-center">
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-sm font-medium text-orange-500 backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
                        </span>
                        <span>{aboutData.eyebrow}</span>
                        <Users className="h-4 w-4" />
                    </div>

                    <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-6xl lg:text-7xl">
                        {aboutData.title} <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent dark:from-orange-400 dark:to-orange-600">{aboutData.highlight}</span>
                    </h1>

                    <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400 md:text-xl">
                        {aboutData.description}
                    </p>
                </div>
            </section>

            <section className="bg-zinc-50 py-20 dark:bg-[#0A0A0A]" dir="rtl">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid items-center gap-8 rounded-[2rem] border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#111111] md:p-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <p className="mb-3 text-sm font-bold text-orange-500">قصتنا</p>
                            <h2 className="mb-4 text-3xl font-black text-zinc-900 dark:text-white md:text-4xl">
                                قصة تشكلت من شغف بصري وجمهور يحرص على التعلم
                            </h2>
                            <p className="text-lg leading-9 text-zinc-600 dark:text-zinc-300">
                                {aboutData.story}
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {stats.map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-center dark:border-zinc-800 dark:bg-[#0A0A0A]"
                                >
                                    <p className="text-3xl font-black text-orange-500">{stat.value}</p>
                                    <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-20 dark:bg-black" dir="rtl">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mb-10 text-center">
                        <p className="mb-2 text-sm font-bold text-orange-500">قيمنا</p>
                        <h3 className="text-3xl font-black text-zinc-900 dark:text-white md:text-4xl">
                            ما الذي يجعل عدسة مختلفة؟
                        </h3>
                    </div>

                    <div className="grid gap-6 md:grid-cols-3">
                        {values.map((value, index) => (
                            <div
                                key={value.title}
                                className="rounded-[1.75rem] border border-zinc-200 bg-zinc-50 p-6 transition hover:-translate-y-1 hover:border-orange-500/40 hover:shadow-[0_16px_40px_-18px_rgba(249,115,22,0.4)] dark:border-zinc-800 dark:bg-[#0A0A0A]"
                            >
                                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500/10 text-lg font-black text-orange-500">
                                    {index + 1}
                                </div>
                                <h4 className="mb-3 text-xl font-bold text-zinc-900 dark:text-white">{value.title}</h4>
                                <p className="text-base leading-8 text-zinc-600 dark:text-zinc-300">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default AboutHeaderSection;
