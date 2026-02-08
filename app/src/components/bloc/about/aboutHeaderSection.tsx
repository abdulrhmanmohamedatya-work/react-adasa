import { Users } from "lucide-react";

const AboutHeaderSection = () => {
    return (
        <section className="relative w-full overflow-hidden bg-white dark:bg-black py-24 md:py-32" dir="rtl">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[100px]"></div>

            <div className="container relative z-10 mx-auto px-4 text-center">
                <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-sm font-medium text-orange-500 backdrop-blur-sm">
                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500"></span>
                    </span>
                    <span>من نحن</span>
                    <Users className="h-4 w-4" />
                </div>

                <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-6xl lg:text-7xl">
                    نحن <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-400 dark:to-orange-600">عدسة</span>
                </h1>

                <p className="mx-auto max-w-2xl text-lg text-zinc-600 dark:text-zinc-400 md:text-xl">
                    فريق شغوف بفن التصوير الفوتوغرافي، نشارك معكم خبراتنا ومعرفتنا لمساعدتكم على تطوير مهاراتكم وإطلاق إبداعكم
                </p>
            </div>
        </section>
    );
}

export default AboutHeaderSection;
