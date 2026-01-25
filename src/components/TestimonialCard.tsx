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
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card rounded-xl p-8 shadow-lg border border-border relative h-full flex flex-col"
        >
            {/* Quote Icon */}
            <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Quote className="w-5 h-5 text-primary-foreground" />
                </div>
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-4 pt-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className={`w-5 h-5 ${i < rating ? "text-gold fill-gold" : "text-border"
                            }`}
                    />
                ))}
            </div>

            {/* Quote */}
            <p className="text-foreground leading-relaxed mb-6 italic flex-grow line-clamp-5" title={quote}>"{quote}"</p>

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