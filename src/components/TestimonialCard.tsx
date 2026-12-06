import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface TestimonialCardProps {
    name: string;
    company: string | null | undefined;
    industry: string;
    quote: string;
    rating: number;
    index?: number;
}

const TestimonialCard = ({
    name,
    company,
    industry,
    quote,
    rating,
    index = 0,
}: TestimonialCardProps) => {
    const displayQuote = quote.replace(/\b(?:wallmart(?:\s+paints?)?|wall\s*nova)\b/gi, "Wallnovo");

    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.38, delay: Math.min(index, 4) * 0.055 }}
            className="site-card relative flex h-full flex-col p-5 sm:p-7"
        >
            {/* Quote Icon */}
            <div className="absolute right-5 top-5">
                <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Quote className="size-4 text-primary" />
                </div>
            </div>

            {/* Rating */}
            <div className="flex gap-0.5 mb-5 pr-9">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`size-4 ${i < rating ? "text-gold fill-gold" : "text-border"
                            }`}
                    />
                ))}
            </div>

            {/* Quote */}
            <p className="text-foreground leading-relaxed mb-6 flex-grow line-clamp-5" title={displayQuote}>"{displayQuote}"</p>

            {/* Author */}
            <div className="border-t border-border pt-4 mt-auto">
                <p className="font-heading font-bold text-foreground">{name}</p>
                <p className="text-sm text-muted-foreground">{company}</p>
                <p className="text-xs text-primary mt-1">{industry}</p>
            </div>
        </motion.div>
    );
};

export default TestimonialCard;
