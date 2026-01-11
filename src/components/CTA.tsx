import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";

interface CTAProps {
    title: string;
    description: string;
    primaryText?: string;
    primaryLink?: string;
    showPhone?: boolean;
}

const CTA = ({
    title,
    description,
    primaryText = "Get a Quote",
    primaryLink = "/contact",
    showPhone = true,
}: CTAProps) => {
    return (
        <section className="bg-gradient-hero relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-background rounded-full -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-background rounded-full translate-x-1/3 translate-y-1/3" />
            </div>

            <div className="container-custom section-padding relative z-10">
                <div className="max-w-3xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-background mb-6"
                    >
                        {title}
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-background/80 text-lg mb-8 leading-relaxed"
                    >
                        {description}
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-background text-primary hover:bg-background/90 text-lg px-8 py-6"
                        >
                            <Link to={primaryLink}>
                                {primaryText}
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>
                        {showPhone && (
                            <a
                                href="tel:+916379001493"
                                className="flex items-center gap-2 text-background/90 hover:text-background transition-colors font-medium"
                            >
                                <Phone className="w-5 h-5" />
                                +91 63790 01493
                            </a>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default CTA;