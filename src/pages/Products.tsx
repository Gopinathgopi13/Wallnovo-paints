import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import CTA from "@/components/CTA";

import heroProducts from "@/assets/lead-form-background.webp";
import productDecorative from "@/assets/product-decorative.jpg";
import productIndustrial from "@/assets/product-industrial.jpg";
import productSpecialty from "@/assets/product-specialty.jpg";

const productCategories = [
    {
        title: "Decorative Paints",
        description: "Transform your spaces with our premium range of interior and exterior decorative paints. Designed for superior coverage, durability, and stunning finishes.",
        image: productDecorative,
        products: [
            "Interior Emulsion Paints",
            "Exterior Emulsion Paints",
            "Enamels",
            "Primers and Putty",
        ],
    },
    {
        title: "Industrial & Protective Coatings",
        description: "High-performance coatings engineered for demanding industrial environments. Protect your assets with our advanced protective solutions.",
        image: productIndustrial,
        products: [
            "Epoxy Floor Coatings",
            "PU Coatings",
            "Anti-Corrosive Paints",
            "Metal Primers and Finishes",
        ],
    },
    {
        title: "Specialty Coatings",
        description: "Specialized coating solutions for unique applications. From flooring to waterproofing, we have the right solution for every challenge.",
        image: productSpecialty,
        products: [
            "Heat-Resistant Paints",
            "Chemical-Resistant Coatings",
            "Waterproofing Coatings",
            "Custom-Formulated Coatings",
        ],
    },
];

const features = [
    "Superior adhesion and coverage",
    "Excellent color retention",
    "Weather and UV resistant",
    "Low VOC formulations",
    "Easy application",
    "Long-lasting protection",
];

const Products = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Complete Range of Coating Solutions"
                subtitle="Our Products"
                description="From decorative paints to industrial coatings — quality formulations for every application."
                backgroundImage={heroProducts}
                height="medium"
            />

            {/* Product Categories */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Product Categories"
                        title="Explore Our Range"
                        description="High-quality paints and coatings for residential, commercial, and industrial applications."
                    />
                    <div className="space-y-24">
                        {productCategories.map((category, index) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""
                                    }`}
                            >
                                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                                    <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                        <img
                                            src={category.image}
                                            alt={category.title}
                                            className="w-full aspect-[4/3] object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent" />
                                    </div>
                                </div>
                                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                                    <h3 className="text-3xl font-heading font-bold text-foreground mb-4">
                                        {category.title}
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6">
                                        {category.description}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {category.products.map((product, i) => (
                                            <motion.div
                                                key={product}
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: i * 0.05 }}
                                                className="flex items-center gap-3 bg-accent/50 rounded-lg px-4 py-3"
                                            >
                                                <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                                                <span className="text-foreground text-sm">{product}</span>
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Bar */}
            <section className="bg-gradient-primary py-8">
                <div className="container-custom">
                    <div className="flex flex-wrap justify-center gap-6 md:gap-12">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center gap-2"
                            >
                                <div className="w-2 h-2 rounded-full bg-background" />
                                <span className="text-background text-sm font-medium">{feature}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Product Cards Grid */}
            {/* <section className="section-padding bg-light-grey">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Quick Overview"
                        title="Popular Product Lines"
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {productCategories.map((category, index) => (
                            <ProductCard
                                key={category.title}
                                title={category.title}
                                description={category.description.slice(0, 100) + "..."}
                                image={category.image}
                                products={category.products.slice(0, 4)}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section> */}

            {/* Technical Support */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="bg-gradient-primary rounded-3xl p-8 md:p-12 lg:p-16 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-4">
                                Need Technical Guidance?
                            </h2>
                            <p className="text-background/80 max-w-2xl mx-auto mb-6">
                                Our expert team can help you select the right product for your specific
                                application. Get recommendations based on substrate, environment, and performance requirements.
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <a
                                    href="/contact"
                                    className="inline-flex items-center px-8 py-3 bg-background text-primary rounded-lg font-medium hover:bg-background/90 transition-colors"
                                >
                                    Request Technical Data Sheet
                                </a>
                                <a
                                    href="tel:+911234567890"
                                    className="inline-flex items-center px-8 py-3 border-2 border-background text-background rounded-lg font-medium hover:bg-background/10 transition-colors"
                                >
                                    Call Technical Support
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTA
                title="Ready to Place an Order?"
                description="Contact our sales team for pricing, availability, and bulk order inquiries."
                primaryText="Get a Quote"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Products;