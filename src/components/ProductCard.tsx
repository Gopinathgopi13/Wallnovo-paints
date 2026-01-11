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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-border"
        >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                <h3 className="absolute bottom-4 left-4 right-4 text-xl font-heading font-bold text-background">
                    {title}
                </h3>
            </div>

            {/* Content */}
            <div className="p-6">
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
                    className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
                >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </motion.div>
    );
};

export default ProductCard;