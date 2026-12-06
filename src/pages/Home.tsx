import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ReviewForm } from "@/components/ReviewForm";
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
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";


import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTA from "@/components/CTA";

import heroHome from "@/assets/hero-wallnovo-paint-roller.jpg";
import productDecorative from "@/assets/product-decorative.jpg";
import productIndustrial from "@/assets/product-industrial.jpg";
import productSpecialty from "@/assets/product-specialty.jpg";

const whyChooseUs = [
    {
        icon: Shield,
        title: "Help choosing a coating",
        description: "Get guidance based on the surface, site conditions and finish you need.",
    },
    {
        icon: Award,
        title: "Consistent quality",
        description: "We check our formulations so you can plan repeat orders with confidence.",
    },
    {
        icon: Factory,
        title: "Project-specific formulations",
        description: "Discuss specific finish or protection requirements for your site.",
    },
    {
        icon: CheckCircle,
        title: "Options for your budget",
        description: "Compare paints and coatings based on your project needs and budget.",
    },
    {
        icon: Wrench,
        title: "Application support",
        description: "Ask about surface preparation, application and troubleshooting.",
    },
    {
        icon: Car,
        title: "Supply planning",
        description: "Discuss quantities and your delivery schedule before work begins.",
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
        description: "Refresh bedrooms and living spaces or give exposed exterior walls a new coat.",
        image: productDecorative,
        products: ["Interior Emulsions", "Exterior Emulsions", "Texture Finishes", "Primers & Putty"],
    },
    {
        title: "Industrial Coatings",
        description: "Protect machinery, metal structures and equipment with coatings suited to their working conditions.",
        image: productIndustrial,
        products: ["Anti-Corrosive Paints", "Heat-Resistant Coatings", "Chemical-Resistant Coatings", "Metal Primers"],
    },
    {
        title: "Speciality Coatings",
        description: "Choose coatings for busy floors, marked traffic routes and areas where waterproofing is needed.",
        image: productSpecialty,
        products: ["Epoxy Floor Coatings", "PU Coatings", "Road Marking Paints", "Waterproofing Solutions"],
    },
];



const Home = () => {
    const [testimonials, setTestimonials] = useState<{
        name: string;
        company: string;
        industry: string;
        quote: string;
        rating: number;
    }[]>([]);

    useEffect(() => {
        fetch("https://wallmartpaints.com/testimonials.php")
            .then((res) => res.json())
            .then((data) => setTestimonials(data))
            .catch((err) => console.error("Failed to fetch testimonials:", err));
    }, []);

    const handleReviewAdded = (newReview: any) => {
        setTestimonials((prev) => [newReview, ...prev]);
    };
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Innovation in Every Coat. Excellence in Every Finish."
                subtitle="Wallnovo Paints"
                description="Advanced Paints & Coatings for Residential, Commercial and Industrial Applications."
                ctaText="Explore Our Products"
                ctaLink="/products"
                secondaryCtaText="Discover Wallnovo"
                secondaryCtaLink="/about"
                backgroundImage={heroHome}
                height="medium"
                overlayClassName="bg-gradient-to-r from-slate-950/75 via-slate-950/55 to-slate-950/35 md:from-slate-950/40 md:via-slate-950/30 md:to-transparent"
            />


            {/* About Preview */}
            <section className="bg-light-grey pb-12 pt-8 md:pb-16 md:pt-10">
                <div className="container-custom">
                    <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-10">
                        <div>
                            <p className="text-primary font-medium mb-3 tracking-wide uppercase text-sm">
                                About Wallnovo
                            </p>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                                How we develop our paints and coatings
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Wallnovo Paints develops decorative paints and protective coatings for homes, commercial buildings and industrial sites. We start with what the finish needs to do, from bringing colour to a room to protecting surfaces in demanding environments.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Research and formulation expertise guide what we make. We refine how our products apply and perform, then focus on consistency in manufacturing so customers can rely on the finish.
                            </p>
                            <ul className="space-y-3 mb-8">
                                {["A decade of experience", "Distribution across India"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary" />
                                        <span className="text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <Button asChild className="bg-gradient-primary hover:opacity-90">
                                <Link to="/about">
                                    About Wallnovo
                                    <ArrowRight className="ml-2 w-5 h-5" />
                                </Link>
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2">
                            {whyChooseUs.map((item, index) => (
                                <div
                                    key={index}
                                    className="site-card site-card-interactive p-5 sm:p-6"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                                        <item.icon className="w-5 h-5 text-primary" />
                                    </div>
                                    <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Products"
                        title="From a room refresh to a site repaint"
                        description="Start with the surface you’re working on. Explore decorative paints for walls, protective coatings for metal, and speciality finishes for floors and exposed areas."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        {products.map((product, index) => (
                            <ProductCard key={product.title} {...product} index={index} />
                        ))}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mt-8"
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
                        title="From building sites to factory floors"
                        description="Find options for residential and commercial buildings, infrastructure projects, fabrication shops and manufacturing facilities."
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
                                className="border border-white/15 bg-white/10 rounded-2xl p-4 sm:p-6 text-center hover:bg-background/20 transition-colors"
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
                        title="What Our Clients Say"
                        description="See what customers say about using Wallnovo paints and coatings on their projects."
                    />
                    <div className="flex justify-end mb-5">
                        <ReviewForm onReviewAdded={handleReviewAdded} />
                    </div>
                    <div>
                        <Carousel
                            opts={{
                                align: "start",
                                loop: true,
                            }}
                            className="w-full"
                        >
                            <CarouselContent className="-ml-4 h-full items-stretch">
                                {testimonials.map((testimonial, index) => (
                                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4 h-auto">
                                        <div className="h-full p-1">
                                            <TestimonialCard {...testimonial} index={index} />
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>
                        </Carousel>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Tell us what needs painting"
                description="Share your location, surface type and approximate area. We’ll help you shortlist products and prepare a quote for the job."
                primaryText="Request a Quote"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Home;
