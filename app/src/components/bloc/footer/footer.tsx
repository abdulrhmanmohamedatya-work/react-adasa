import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { GithubIcon } from "@/assets/icons/GithubIcon";
import { TwitterIcon } from "@/assets/icons/TwitterIcon";
import { YoutubeIcon } from "@/assets/icons/youtube";
import { LinkedinIcon } from "@/assets/icons/linkedin";
import { CursorClickIcon } from "@/assets/icons/cursor-click";
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { useForm } from "react-hook-form";


const sections = [
    {
        title: "استكشف",
        links: [
            { name: "الرئيسية", to: "/" },
            { name: "المدونة", to: "/blog" },
            { name: "من نحن", to: "/about" },
        ],
    },
    {
        title: "التصنيفات",
        links: [
            { name: "إضاءة", to: "/category/lighting" },
            { name: "بورتريه", to: "/category/portrait" },
            { name: "مناظر طبيعية", to: "/category/landscape" },
            { name: "تقنيات", to: "/category/techniques" },
        ],
    },
];

const socialLinks = [
    { icon: LinkedinIcon, name: "LinkedIn", href: "#" },
    { icon: YoutubeIcon, name: "YouTube", href: "#" },
    { icon: GithubIcon, name: "GitHub", href: "#" },
    { icon: TwitterIcon, name: "Twitter", href: "#" },
];


const Schema = z.object({
    email: z.string().email("البريد الإلكتروني غير صالح - ").regex(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/).min(1, "البريد الإلكتروني مطلوب"),
});


function FooterForm() {


    const { register, handleSubmit, formState, reset, clearErrors } = useForm({
        mode: "all",
        resolver: zodResolver(Schema),
        defaultValues: {
            email: " ",
        }
    });

    function handleEmailSubmit() {
        reset({
            email: "",
        });
    }

    return (
        <div className="space-y-4">
            <p className="font-medium text-foreground">ابقى على اطلاع</p>
            <p className="text-sm text-muted-foreground">
                اشترك للحصول على أحدث المقالات والتحديثات.
            </p>
            <form onSubmit={handleSubmit(handleEmailSubmit)} >
                <Field>
                    <FieldLabel htmlFor="checkout-7j9-card-number-uw1">
                        الايميل
                    </FieldLabel>
                    <Input
                        id="checkout-7j9-card-number-uw1"
                        {...register("email", {
                            onChange: () => clearErrors("email")
                            ,
                        })}
                        type="email"
                        placeholder="أدخل بريدك الإلكتروني"
                        className="rounded-full py-5"
                    />
                    {formState.errors.email && (
                        <FieldDescription className="mb-5 text-red-500 text-sm">
                            {formState.errors.email.message}
                        </FieldDescription>
                    )}
                </Field>
                <Button
                    type="submit"
                    className="group w-full rounded-full py-5 flex items-center justify-center gap-2 mt-2"
                >
                    <CursorClickIcon className="w-4 h-4 opacity-0 translate-y-1 transition-all group-hover:opacity-100 group-hover:translate-y-0" />
                    اشترك
                </Button>
            </form>
        </div>
    );
}

function HeroFooter() {
    return (
        <div>
            <Link to="/" className="flex items-center gap-2">
                <span className="px-5 py-3 rounded-2xl font-bold bg-primary text-white">
                    ع
                </span>
                <span className="text-xl font-bold">عدسة</span>
            </Link>

            <p className="mt-4 max-w-xs text-muted-foreground">
                مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين
                ونصائح عملية لتطوير مهاراتكم.
            </p>

            <ul className="mt-8 flex gap-6">
                {socialLinks.map(({ icon: Icon, name, href }, idx) => (
                    <li key={idx}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={name}
                            className="text-muted-foreground hover:text-primary transition-all"
                        >
                            <Icon className="w-6 h-6" />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function FooterColumn() {
    return (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
            {sections.map((section, idx) => (
                <div key={idx}>
                    <p className="font-medium text-foreground">{section.title}</p>
                    <ul className="mt-6 space-y-4 text-sm">
                        {section.links.map((link, linkIdx) => (
                            <li key={linkIdx}>
                                <motion.span
                                    whileHover={{ x: -10 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="inline-block"
                                >
                                    <Link
                                        to={link.to}
                                        className="text-muted-foreground hover:text-primary transition-all"
                                    >
                                        {link.name}
                                    </Link>
                                </motion.span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
            <FooterForm />
        </div>
    );
}

function FooterBottom() {
    return (
        <div className="flex flex-wrap justify-center md:justify-between gap-2 pb-10">
            <p className="text-xs text-muted-foreground">
                © 2026 عدسة. صنع بكل{" "}
                <span className="font-bold text-primary">حب</span> جميع الحقوق محفوظة.
            </p>
            <div className="flex gap-4 text-sm">
                <span className="hover:text-primary transition-all cursor-pointer">
                    سياسة الخصوصية
                </span>
                <span className="hover:text-primary transition-all cursor-pointer">
                    شروط الخدمة
                </span>
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={cn("bg-white dark:bg-black py-5 shadow-sm")}
        >
            <div className="container mx-auto">
                <div className="space-y-8 px-4 sm:px-6 lg:space-y-16 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 border-b pb-8">
                        <HeroFooter />
                        <FooterColumn />
                    </div>
                    <FooterBottom />
                </div>
            </div>
        </motion.footer>
    );
}