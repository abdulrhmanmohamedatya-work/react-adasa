import { Link } from "react-router-dom";
import { Home, BookOpen, Frown } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-white dark:bg-black flex items-center justify-center" dir="rtl">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/5 dark:bg-orange-500/10 blur-[120px]"></div>

            <div className="container relative z-10 mx-auto px-4 py-16 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="mb-8 text-[150px] font-black leading-none text-orange-500 md:text-[200px] lg:text-[250px]"
                >
                    404
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative mx-auto mb-12 flex h-32 w-32 items-center justify-center"
                >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-orange-500/30 bg-orange-500/10 backdrop-blur-sm">
                        <Frown className="h-12 w-12 text-orange-500" />
                    </div>

                    <motion.div
                        animate={{
                            rotate: 360,
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute inset-0"
                    >
                        <div className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-orange-500"></div>
                    </motion.div>

                    <motion.div
                        animate={{
                            rotate: 360,
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "linear",
                            delay: 2,
                        }}
                        className="absolute inset-0"
                    >
                        <div className="absolute bottom-2 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-orange-400"></div>
                    </motion.div>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mb-4 text-3xl font-bold text-zinc-900 dark:text-white md:text-4xl lg:text-5xl"
                >
                    عفواً! الصفحة غير موجودة
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mx-auto mb-12 max-w-md text-lg text-zinc-600 dark:text-zinc-400"
                >
                    الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                    <Link
                        to="/"
                        className="group flex items-center gap-2 rounded-full bg-orange-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-orange-500/25 transition-all hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 hover:scale-105"
                    >
                        <Home className="h-5 w-5" />
                        <span>الذهاب للرئيسية</span>
                    </Link>

                    <Link
                        to="/blog"
                        className="group flex items-center gap-2 rounded-full border-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0A0A0A] px-8 py-4 text-base font-semibold text-zinc-900 dark:text-white transition-all hover:border-orange-500 hover:bg-zinc-50 dark:hover:bg-zinc-900"
                    >
                        <BookOpen className="h-5 w-5" />
                        <span>تصفح المقالات</span>
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    className="mt-16 border-t border-zinc-200 dark:border-zinc-800 pt-8"
                >
                    <p className="mb-4 text-sm text-zinc-500">قد تجد هذه الصفحات مفيدة:</p>
                    <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
                        <Link
                            to="/blog"
                            className="text-orange-500 transition-colors hover:text-orange-600 hover:underline"
                        >
                            المدونة
                        </Link>
                        <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"></span>
                        <Link
                            to="/about"
                            className="text-orange-500 transition-colors hover:text-orange-600 hover:underline"
                        >
                            من نحن
                        </Link>
                        <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700"></span>
                        <Link
                            to="/"
                            className="text-orange-500 transition-colors hover:text-orange-600 hover:underline"
                        >
                            الخصوصية
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

export default NotFound;
