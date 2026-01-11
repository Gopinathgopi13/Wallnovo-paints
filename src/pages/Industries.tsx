import { motion } from "framer-motion";
import {
    Building2,
    Factory,
    Wrench,
    Car,
    Home,
    Ship,
    Zap,
    Droplets,
    ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

import heroProjects from "@/assets/hero-projects.jpg";

const industries = [
    {
        icon: Building2,
        title: "Construction & Infrastructure",
        description: "Comprehensive coating solutions for buildings, bridges, and infrastructure projects. From weather-resistant exteriors to durable interior finishes.",
        solutions: [
            "Exterior Weather-Proof Coatings",
            "Interior Decorative Finishes",
            "Structural Steel Protection",
            "Waterproofing Systems",
        ],
    },
    {
        icon: Factory,
        title: "Industrial Flooring",
        description: "Heavy-duty floor coating systems designed to withstand industrial wear, chemicals, and extreme conditions. Perfect for factories and warehouses.",
        solutions: [
            "Epoxy Floor Systems",
            "Polyurethane Coatings",
            "Anti-Static Flooring",
            "Chemical Resistant Floors",
        ],
    },
    {
        icon: Wrench,
        title: "Engineering & Fabrication",
        description: "Protective coatings for machinery, equipment, and fabricated steel structures. Engineered for maximum protection and longevity.",
        solutions: [
            "Anti-Corrosive Primers",
            "Machine Finish Paints",
            "Heat Resistant Coatings",
            "Zinc-Rich Systems",
        ],
    },
    {
        icon: Car,
        title: "Automotive & Ancillary Units",
        description: "Specialized coatings for automotive components and ancillary industries. Superior finish and durability for demanding applications.",
        solutions: [
            "Component Coatings",
            "Underbody Protection",
            "NC Lacquers",
            "Primer Systems",
        ],
    },
    {
        icon: Home,
        title: "Commercial & Residential Projects",
        description: "Premium decorative paints for homes, offices, and commercial spaces. Beautiful finishes that last for years.",
        solutions: [
            "Premium Emulsions",
            "Texture Finishes",
            "Wood Coatings",
            "Designer Paints",
        ],
    },
];

const Industries = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Coating Solutions for Every Industry"
                subtitle="Industries We Serve"
                description="Specialized formulations and expert support for diverse industrial applications."
                backgroundImage={heroProjects}
                height="medium"
            />

            {/* Industries Grid */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Expertise"
                        title="Industry-Specific Solutions"
                        description="We understand that different industries have unique coating requirements. Our technical team works closely with clients to deliver tailored solutions."
                    />

                    <div className="grid md:grid-cols-2 gap-8">
                        {industries.map((industry, index) => (
                            <motion.div
                                key={industry.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow group"
                            >
                                <div className="flex items-start gap-6">
                                    <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <industry.icon className="w-8 h-8 text-primary-foreground" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-heading font-bold text-foreground mb-3">
                                            {industry.title}
                                        </h3>
                                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                                            {industry.description}
                                        </p>
                                        <div className="grid grid-cols-2 gap-2 mb-4">
                                            {industry.solutions.map((solution) => (
                                                <div key={solution} className="flex items-center gap-2">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                                                    <span className="text-xs text-foreground">{solution}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <Link
                                            to="/contact"
                                            className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all"
                                        >
                                            Learn More
                                            <ArrowRight className="w-4 h-4" />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us for Your Industry */}
            <section className="section-padding bg-gradient-hero">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Why Partner With Us"
                        title="Industry Expertise You Can Trust"
                        light
                    />
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Technical Support",
                                description: "Dedicated technical team to help you select the right products and application methods for your specific requirements.",
                            },
                            {
                                title: "Custom Formulations",
                                description: "Ability to develop custom coating solutions for unique challenges and specialized applications.",
                            },
                            {
                                title: "On-Site Assistance",
                                description: "Our experts can visit your site to assess conditions and recommend the optimal coating system.",
                            },
                        ].map((item, index) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-background/10 backdrop-blur-sm rounded-xl p-8 text-center"
                            >
                                <h3 className="text-xl font-heading font-bold text-background mb-3">
                                    {item.title}
                                </h3>
                                <p className="text-background/80 text-sm">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTA
                title="Need Industry-Specific Solutions?"
                description="Our technical team is ready to help you find the perfect coating solution for your industry."
                primaryText="Talk to an Expert"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Industries;