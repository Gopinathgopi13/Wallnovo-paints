import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    Shield,
    Award,
    Factory,
    Building2,
    Wrench,
    Car,
    Home as HomeIcon,
    ArrowRight,
    CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";

import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTA from "@/components/CTA";

import heroHome from "@/assets/hero-products.jpg";
// import heroHome from "@/as"
import productDecorative from "@/assets/product-decorative.jpg";
import productIndustrial from "@/assets/product-industrial.jpg";
import productSpecialty from "@/assets/product-specialty.jpg";

const whyChooseUs = [
    {
        icon: Shield,
        title: "Experienced Technical Expertise",
        description: "Deep technical knowledge in coatings to provide the best solutions.",
    },
    {
        icon: Award,
        title: "Consistent Quality",
        description: "Reliable formulations ensuring performance and superior finish.",
    },
    {
        icon: Factory,
        title: "Customized Development",
        description: "Tailored product development to meet specific customer requirements.",
    },
    {
        icon: CheckCircle,
        title: "Competitive Pricing",
        description: "High-quality products at competitive market rates.",
    },
    {
        icon: Wrench,
        title: "Strong Technical Support",
        description: "After-sales support including application guidance and troubleshooting.",
    },
    {
        icon: Car,
        title: "On-time Delivery",
        description: "Commitment to timely supply and logistics.",
    },
];

const industries = [
    { icon: Building2, name: "Construction & Infrastructure" },
    { icon: Factory, name: "Industrial Flooring" },
    { icon: Wrench, name: "Engineering & Fabrication" },
    { icon: Car, name: "Automotive & Ancillary" },
    { icon: HomeIcon, name: "Commercial & Residential" },
];

const products = [
    {
        title: "Decorative Paints",
        description: "Premium interior and exterior paints with superior finish and color retention.",
        image: productDecorative,
        products: ["Interior Emulsions", "Exterior Emulsions", "Texture Finishes", "Primers & Putty"],
    },
    {
        title: "Industrial Coatings",
        description: "High-performance protective coatings for industrial applications.",
        image: productIndustrial,
        products: ["Anti-Corrosive Paints", "Heat Resistant Coatings", "Chemical Resistant", "Metal Primers"],
    },
    {
        title: "Specialty Coatings",
        description: "Specialized solutions for unique application requirements.",
        image: productSpecialty,
        products: ["Epoxy Floor Coatings", "PU Coatings", "Road Marking Paints", "Waterproofing Solutions"],
    },
];

const testimonials = [
    {
        name: "Rajesh Kumar",
        company: "Kumar Constructions",
        industry: "Construction",
        quote: "Wallmart Paints has been our trusted partner for over 5 years. Their quality and consistency are unmatched in the industry.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        company: "TechFab Industries",
        industry: "Manufacturing",
        quote: "The anti-corrosive coatings from Wallmart have significantly extended the life of our equipment. Excellent technical support!",
        rating: 5,
    },
    {
        name: "Amit Patel",
        company: "Patel Interiors",
        industry: "Interior Design",
        quote: "Beautiful finishes and amazing color options. Our clients love the premium feel of Wallmart decorative paints.",
        rating: 5,
    },
];

const Home = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Welcome to WALLMART PAINTS"
                subtitle="Premium Paint Solutions"
                description="Durability • Performance • Superior Finish — Trusted by industries across India for over two decades."
                ctaText="View Our Products"
                ctaLink="/products"
                backgroundImage={heroHome}
            />


            {/* About Preview */}
            <section className="section-padding bg-light-grey">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
                                About Wallmart Paints
                            </p>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                                Crafting Excellence in Every Drop
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                At Wallmart paints, we manufacture high-quality paints and coatings designed to deliver durability, performance, and superior finish. With strong technical expertise and a commitment to innovation, we provide coating solutions for industrial, commercial, and decorative applications.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Our products are developed using carefully selected raw materials and strict quality control processes to ensure long-lasting protection and consistent results.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {["ISO 9001:2015 Certified", "20+ Years of Experience", "Pan-India Distribution", "Technical Support Team"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span className="text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button asChild className="bg-gradient-primary hover:opacity-90">
                                <Link to="/about">
                                    Learn More About Us
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="grid grid-cols-2 gap-4"
                        >
                            {whyChooseUs.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-card p-6 rounded-xl shadow-lg border border-border hover:shadow-xl transition-shadow"
                                >
                                    <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                                        <item.icon className="w-6 h-6 text-primary-foreground" />
                                    </div>
                                    <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Products"
                        title="Complete Range of Paint Solutions"
                        description="From decorative paints to industrial coatings, we offer comprehensive solutions for every application."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((product, index) => (
                            <ProductCard key={product.title} {...product} index={index} />
                        ))}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                            <Link to="/products">
                                View All Products
                                <ArrowRight className="ml-2 w-5 h-5" />
                            </Link>
                        </Button>
                    </motion.div>
                </div>
            </section>

            {/* Industries Section */}
            <section className="section-padding bg-gradient-hero">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Industries We Serve"
                        title="Trusted Across Sectors"
                        description="Our products power diverse industries with reliable, high-performance coating solutions."
                        light
                    />
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {industries.map((industry, index) => (
                            <motion.div
                                key={industry.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-background/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-background/20 transition-colors"
                            >
                                <div className="w-14 h-14 rounded-full bg-background/20 flex items-center justify-center mx-auto mb-4">
                                    <industry.icon className="w-7 h-7 text-background" />
                                </div>
                                <p className="text-background font-medium text-sm">{industry.name}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Testimonials"
                        title="What Our Clients Say"
                        description="Building lasting relationships through quality products and exceptional service."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <TestimonialCard key={testimonial.name} {...testimonial} index={index} />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Transform Your Project?"
                description="Connect with our technical team for expert guidance and customized solutions for your coating needs."
                primaryText="Get a Free Quote"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Home;