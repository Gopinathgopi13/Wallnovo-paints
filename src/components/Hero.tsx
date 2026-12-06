import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface HeroProps {
    title: string;
    subtitle?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
    backgroundImage: string;
    overlay?: boolean;
    overlayClassName?: string;
    height?: "full" | "large" | "medium";
    align?: "left" | "center";
}

const Hero = ({
    title,
    subtitle,
    description,
    ctaText,
    ctaLink = "/products",
    secondaryCtaText = "Contact Us",
    secondaryCtaLink = "/contact",
    backgroundImage,
    overlay = true,
    overlayClassName = "bg-gradient-to-br from-slate-950/95 via-slate-950/70 to-slate-950/40",
    height = "large",
    align = "left",
}: HeroProps) => {
    const reduceMotion = useReducedMotion();
    const heightClasses = {
        full: "min-h-[calc(100svh-5rem)]",
        large: "min-h-[76svh]",
        medium: "min-h-[52svh]",
    };

    return (
        <section
            className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden bg-slate-950 py-20`}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            />

            {/* Overlay */}
            {overlay && (
                <div className={`absolute inset-0 ${overlayClassName}`} />
            )}

            {/* Content */}
            <div className={`relative z-10 container-custom w-full ${align === "center" ? "text-center" : ""}`}>
                <div className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold tracking-wider uppercase text-sm mb-6 shadow-sm"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    <motion.h1
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-[1.08] mb-6"
                    >
                        {title}
                    </motion.h1>

                    {description && (
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.26 }}
                            className="text-white/85 text-base md:text-lg mb-8 leading-relaxed"
                        >
                            {description}
                        </motion.p>
                    )}

                    {ctaText && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.32 }}
                            className={`flex flex-wrap gap-3 ${align === "center" ? "justify-center" : ""}`}
                        >
                            <Button
                                asChild
                                size="lg"
                                className="bg-white text-slate-950 hover:bg-slate-100 rounded-lg font-semibold px-6"
                            >
                                <Link to={ctaLink}>
                                    {ctaText}
                                    <ChevronRight className="ml-2 w-5 h-5" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-white/40 bg-transparent text-white hover:bg-white/15 hover:text-white rounded-lg px-6"
                            >
                                <Link to={secondaryCtaLink}>{secondaryCtaText}</Link>
                            </Button>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Scroll Indicator */}
            {!reduceMotion && (height === "full" || height === "large") ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: 2, duration: 1.5 }}
                        className="w-6 h-10 border-2 border-background/30 rounded-full flex items-start justify-center p-1"
                    >
                        <div className="w-1.5 h-3 bg-background/50 rounded-full" />
                    </motion.div>
                </motion.div>
            ) : null}
        </section>
    );
};

export default Hero;
