import { motion } from "framer-motion";
import { Check, Shield, Clock, Palette, Award, Settings } from "lucide-react";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

// Dummy image for hero - reusing one from assets or a placeholder if needed
// Assuming we can use existing assets or a generic one. Using hero-products for now.
import heroImage from "@/assets/hero-products.jpg";
import productDecorative from "@/assets/product-decorative.jpg";
import productIndustrial from "@/assets/product-industrial.jpg";
import productSpecialty from "@/assets/product-specialty.jpg";
import productInteriorLuxury from "@/assets/product-interior-luxury.png";
import productExteriorWeather from "@/assets/product-exterior-weather.png";
import productExteriorDurable from "@/assets/product-exterior-durable.png";

const interiorProducts = [
    {
        title: "Allwin",
        features: ["Value for Money", "Washable", "Wide Coverage", "Rich Finish"],
        image: productDecorative,
    },
    {
        title: "Feather",
        features: ["Medium Sheen", "High Durable", "Stain Guard", "Anti Fungal"],
        image: productSpecialty,
    },
    {
        title: "Hi-Fi",
        features: ["Ceramic Finish", "High Sheen", "Washable", "High Stain Guard", "Anti Fungal"],
        image: productInteriorLuxury,
    },
    {
        title: "Enamels",
        features: [
            "High Enamel Paint",
            "High Gloss Paint",
            "Synthetic Enamel",
            "Zinc Chromate Primer",
            "Red Oxide Primer",
            "Aluminium Primer",
        ],
        image: productIndustrial,
    },
];

const exteriorProducts = [
    {
        title: "Action 5",
        features: ["Elastomeric", "Dirt Resistance", "UV Protection", "Anti Algae", "Water Resistance"],
        image: productExteriorWeather,
    },
    {
        title: "Bolt",
        features: ["UV Protection", "Dirt Resistance", "Anti Algae", "Non Yellowing"],
        image: productExteriorDurable,
    },
    {
        title: "Shadow",
        features: ["Tough Film", "Good Adhesion", "Durable", "Non Yellowing"],
        image: productExteriorDurable,
    },
];

const features = [
    {
        icon: Award,
        title: "Quality Assurance",
        description: "International Standard Quality with QC check done on each batch production.",
    },
    {
        icon: Palette,
        title: "Availability",
        description: "More than 1.5 Lakhs of colour shade options with strong per hour production capacity.",
    },
    {
        icon: Shield,
        title: "Warranty",
        description: "3 – 15 Years Warranty on our range of products.",
    },
];

const WhatWeDo = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="What We Do"
                subtitle="High-Performance Coating Solutions"
                description="We manufacture high-performance interior and exterior paints engineered for durability, finish, and long-term protection."
                backgroundImage={heroImage}
                height="medium"
            />

            {/* Interior Paint Solutions */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Interior Collection"
                        title="Interior Paint Solutions"
                        description="Transform your living spaces with our premium range of interior emulsions and enamels."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {interiorProducts.map((product, index) => (
                            <motion.div
                                key={product.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative rounded-2xl overflow-hidden shadow-lg border border-border group h-full flex flex-col min-h-[400px]"
                            >
                                {/* Background Image with Overlay */}
                                <div className="absolute inset-0">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
                                </div>

                                <div className="relative p-8 flex-grow flex flex-col z-10 h-full justify-end">
                                    <div className="mb-4">
                                        <h3 className="text-2xl font-heading font-bold text-white group-hover:text-primary-light transition-colors">
                                            {product.title}
                                        </h3>
                                        <div className="h-1 w-12 bg-gold-accent mt-2 rounded-full" />
                                    </div>
                                    <ul className="space-y-2">
                                        {product.features.map((feature, i) => (
                                            <li key={i} className="flex items-start gap-2 text-sm text-gray-200">
                                                <Check className="w-4 h-4 text-primary-light mt-0.5 flex-shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Exterior Paint Solutions */}
            <section className="section-padding bg-muted/30">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Exterior Protection"
                        title="Exterior Paint Solutions"
                        description="Advanced protection for your building exteriors against harsh weather conditions."
                    />
                    <div className="grid md:grid-cols-3 gap-8">
                        {exteriorProducts.map((product, index) => (
                            <motion.div
                                key={product.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative rounded-2xl overflow-hidden shadow-lg border border-border group h-full min-h-[400px]"
                            >
                                {/* Background Image with Overlay */}
                                <div className="absolute inset-0">
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
                                </div>

                                <div className="relative p-8 h-full z-10 flex flex-col justify-end text-center">
                                    <div className="mb-6">
                                        <h3 className="text-2xl font-heading font-bold text-white">
                                            {product.title}
                                        </h3>
                                        <div className="h-1 w-12 bg-primary-light mx-auto mt-3 rounded-full opacity-80" />
                                    </div>
                                    <ul className="space-y-3">
                                        {product.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-200 justify-center">
                                                <div className="w-2 h-2 rounded-full bg-primary-light flex-shrink-0" />
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quality Support Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Why Choose Us"
                        title="Quality & Support"
                        description="Our commitment to excellence goes beyond just manufacturing."
                        align="center"
                    />
                    <div className="grid md:grid-cols-3 gap-8 mt-12">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center p-6 border border-transparent hover:border-border rounded-xl transition-colors"
                            >
                                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 text-primary">
                                    <feature.icon className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-heading font-bold mb-3">{feature.title}</h3>
                                <p className="text-muted-foreground">{feature.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTA
                title="Looking for the right paint solution?"
                description="Contact our experts to find the perfect product for your project."
                primaryText="Contact Us"
                primaryLink="/contact"
            />
        </main>
    );
};

export default WhatWeDo;
