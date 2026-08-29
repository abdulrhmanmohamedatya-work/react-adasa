import { useState, useEffect } from "react";
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from "motion/react";
import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle, DrawerHeader } from "@/components/ui/drawer";
import { Button } from '@/components/ui/button';
import { EyeIcon } from '@/assets/icons/EyeIcon';
import { MenuIcon } from "@/assets/icons/MenuIcon";
import { SunIcon } from "@/assets/icons/SunIcon";
import { MoonIcon } from "@/assets/icons/MoonIcon";
import { cn } from "@/lib/utils";

interface TabItem {
    label: string;
    value: string;
    path: string;
}

interface NavbarTabsProps {
    tabs: TabItem[];
}

const tabs: TabItem[] = [
    { label: "الرئيسية", value: "home", path: "/home" },
    { label: "المدونة", value: "blog", path: "/blog" },
    { label: "من نحن", value: "about", path: "/about" },
];

const NavbarTitle = () => {
    return (
        <Link to="/home" className="flex gap-3 items-center group cursor-pointer">
            <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.5, ease: "easeInOut" }} className="relative">
                <div className="absolute inset-0 bg-chart-2/20 blur-lg rounded-full" />
                <EyeIcon className='size-10 text-chart-2 relative z-10' />
            </motion.div>
            <div className="flex flex-col">
                <h2 className='font-bold text-xl tracking-tight leading-none group-hover:text-chart-2 transition-colors duration-300'>عدسة</h2>
                <p className='text-muted-foreground text-xs opacity-85 font-medium'>عالم التصوير الفوتوغرافي</p>
            </div>
        </Link>
    )
}

const NavbarLinks = ({ tabs }: NavbarTabsProps) => {
    const location = useLocation();
    const activePath = location.pathname;

    const isActive = (path: string) => {
        if (path === "/home") {
            return activePath === "/" || activePath === "/home";
        }

        return activePath === path || activePath.startsWith(`${path}/`);
    };

    return (
        <nav className="flex items-center gap-1 rounded-full border border-border/50 bg-secondary/30 p-1.5 backdrop-blur-sm">
            {tabs.map((tab) => {
                const active = isActive(tab.path);

                return (
                    <Link
                        key={tab.value}
                        to={tab.path}
                        className={cn(
                            "relative overflow-hidden rounded-full px-5 py-2 text-sm font-medium transition-colors duration-300",
                            active ? "text-primary-foreground" : "text-muted-foreground hover:text-primary"
                        )}
                    >
                        {active && (
                            <motion.span
                                layoutId="active-pill"
                                className="absolute inset-0 rounded-full bg-primary shadow-md"
                                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                            />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
};

const NavbarTheme = () => {
    const [theme, setTheme] = useState<"dark" | "light">("light");

    useEffect(() => {
        const isDark = document.documentElement.classList.contains("dark");
        setTheme(isDark ? "dark" : "light");
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        if (newTheme === "dark") {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    };

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-full relative overflow-hidden hover:bg-secondary/50">
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                    key={theme}
                    initial={{ y: -20, opacity: 0, rotate: -90 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: 20, opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }} >
                    {theme === 'dark' ? (
                        <MoonIcon className="size-5" />
                    ) : (
                        <SunIcon className="size-5" />
                    )}
                </motion.div>
            </AnimatePresence>
        </Button>
    );
}

const NavbarMobile = ({ tabs }: NavbarTabsProps) => {
    const [open, setOpen] = useState(false);
    return (
        <Drawer open={open} onOpenChange={setOpen} direction="right">
            <DrawerTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden hover:bg-transparent!" >
                    <MenuIcon className="size-6" />
                </Button>
            </DrawerTrigger>
            <DrawerContent className="h-full rounded-none w-[80%] max-w-75 ml-auto">
                <DrawerHeader className="flex justify-between items-center border-b pb-4 mb-4">
                    <DrawerTitle className="font-bold text-xl">القائمة</DrawerTitle>
                    <NavbarTheme />
                </DrawerHeader>

                <div className="px-4 flex flex-col gap-2">
                    {tabs.map((tab) => (
                        <Link
                            key={tab.value}
                            to={tab.path}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/50 transition-all font-medium text-lg text-foreground/80 hover:text-foreground">
                            {tab.label}
                        </Link>
                    ))}
                    <div className="mt-8">
                        <Button className="w-full rounded-xl py-6 text-lg font-bold shadow-lg shadow-primary/20" asChild>
                            <Link to="/blog" onClick={() => setOpen(false)}>ابدأ القراءة</Link>
                        </Button>
                    </div>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

const Navbar = () => {

    return (
        <motion.nav

            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300  dark:bg-black! bg-white! py-5  border-border/40 shadow-sm",
            )}>
            <div className="container mx-auto px-4 md:px-8">
                <div className='flex justify-between items-center'>
                    <NavbarTitle />
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:block">
                        <NavbarLinks tabs={tabs} />
                    </div>
                    <div className='flex items-center gap-3'>
                        <div className="hidden md:flex items-center gap-2">
                            <NavbarTheme />
                            <Button className="rounded-full px-6 font-bold shadow-lg hover:shadow-primary/25 transition-all" asChild>
                                <Link to="/blog">ابدأ القراءة</Link>
                            </Button>
                        </div>
                        <NavbarMobile tabs={tabs} />
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}

export default Navbar;
