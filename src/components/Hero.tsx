import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

interface HeroProps {
    title: string;
    subtitle?: string;
    description?: string;
    ctaText?: string;
    ctaLink?: string;
    backgroundImage: string;
    overlay?: boolean;
    height?: "full" | "large" | "medium";
    align?: "left" | "center";
}

const Hero = ({
    title,
    subtitle,
    description,
    ctaText,
    ctaLink = "/products",
    backgroundImage,
    overlay = true,
    height = "large",
    align = "left",
}: HeroProps) => {
    const heightClasses = {
        full: "min-h-screen",
        large: "min-h-[85vh]",
        medium: "min-h-[65vh]",
    };

    return (
        <section
            className={`relative ${heightClasses[height]} flex items-center justify-center overflow-hidden`}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            />

            {/* Overlay */}
            {overlay && (
                <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/50" />
            )}

            {/* Content */}
            <div className={`relative z-10 container-custom w-full ${align === "center" ? "text-center" : ""}`}>
                <div className={`max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
                    {subtitle && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-semibold tracking-wider uppercase text-sm mb-6 shadow-sm"
                        >
                            {subtitle}
                        </motion.p>
                    )}

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-background leading-tight mb-6"
                    >
                        {title}
                    </motion.h1>

                    {description && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-background/80 text-lg md:text-xl mb-8 leading-relaxed"
                        >
                            {description}
                        </motion.p>
                    )}

                    {ctaText && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                            className={`flex gap-4 ${align === "center" ? "justify-center" : ""}`}
                        >
                            <Button
                                asChild
                                size="lg"
                                className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 py-6"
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
                                className="border-background/30 text-black hover:bg-background/10 text-lg px-8 py-6"
                            >
                                <Link to="/contact">Contact Us</Link>
                            </Button>
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Scroll Indicator */}
            {height === "full" || height === "large" ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.5 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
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
