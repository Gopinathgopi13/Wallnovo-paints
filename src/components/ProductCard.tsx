import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProductCardProps {
    title: string;
    description: string;
    image: string;
    products: string[];
    index: number;
}

const ProductCard = ({ title, description, image, products, index }: ProductCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.38, delay: Math.min(index, 4) * 0.055 }}
            className="site-card site-card-interactive group flex h-full flex-col overflow-hidden"
        >
            {/* Image */}
            <div className="aspect-[16/10] overflow-hidden">
                <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
            </div>

            <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-2 text-xl font-semibold leading-snug">
                    {title}
                </h3>

                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{description}</p>

                <ul className="space-y-2 mb-6">
                    {products.map((product, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-foreground">{product}</span>
                        </li>
                    ))}
                </ul>

                <Link
                    to="/contact"
                    className="mt-auto inline-flex w-fit items-center gap-2 border-t border-border pt-4 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:underline"
                >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </motion.div>
    );
};

export default ProductCard;