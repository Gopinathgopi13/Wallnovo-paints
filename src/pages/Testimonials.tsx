import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

import heroAbout from "@/assets/hero-about.jpg";

const testimonials = [
    {
        name: "Rajesh Kumar",
        role: "Project Manager",
        company: "Kumar Constructions Pvt. Ltd.",
        industry: "Construction",
        quote: "Wallmart Paints has been our trusted partner for over 5 years. Their quality and consistency are unmatched in the industry. The technical support team is always available to help with product selection.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        role: "Maintenance Head",
        company: "TechFab Industries",
        industry: "Manufacturing",
        quote: "The anti-corrosive coatings from Wallmart have significantly extended the life of our equipment. We've seen a 40% reduction in maintenance costs. Excellent product quality and technical support!",
        rating: 5,
    },
    {
        name: "Amit Patel",
        role: "Owner",
        company: "Patel Interiors",
        industry: "Interior Design",
        quote: "Beautiful finishes and amazing color options. Our clients love the premium feel of Wallmart decorative paints. The texture range is particularly impressive.",
        rating: 5,
    },
    {
        name: "Suresh Menon",
        role: "Factory Manager",
        company: "AutoParts India",
        industry: "Automotive",
        quote: "We switched to Wallmart for our factory floor coating two years ago. The epoxy system has held up remarkably well despite heavy forklift traffic. Highly recommended!",
        rating: 5,
    },
    {
        name: "Anita Deshmukh",
        role: "Architect",
        company: "Design Studio Associates",
        industry: "Architecture",
        quote: "The color consistency and finish quality of Wallmart paints make them my go-to recommendation for all projects. Their designer range offers unique options for premium spaces.",
        rating: 4,
    },
    {
        name: "Mohammed Rizwan",
        role: "Procurement Head",
        company: "BuildRight Constructions",
        industry: "Real Estate",
        quote: "Reliable supply chain and competitive pricing without compromising on quality. Wallmart Paints has been instrumental in our project success across multiple sites.",
        rating: 5,
    },
    {
        name: "Kavitha Reddy",
        role: "Operations Director",
        company: "Pharma Facilities Ltd.",
        industry: "Pharmaceutical",
        quote: "For our cleanroom and hygienic areas, Wallmart's specialty coatings have met all our stringent requirements. Their technical team understood our needs perfectly.",
        rating: 5,
    },
    {
        name: "Vikram Singh",
        role: "Chief Engineer",
        company: "Steel Fabricators Co.",
        industry: "Engineering",
        quote: "The zinc-rich primers and industrial topcoats from Wallmart provide excellent protection for our fabricated structures. We've seen significant improvement in coating longevity.",
        rating: 5,
    },
    {
        name: "Deepa Krishnan",
        role: "Interior Designer",
        company: "Luxury Homes Design",
        industry: "Residential",
        quote: "My clients appreciate the premium quality and eco-friendly formulations. The low VOC range is perfect for homes with children. Colors stay vibrant for years.",
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Trusted by Industry Leaders"
                subtitle="Testimonials"
                description="Hear what our clients say about their experience with Wallmart Paints."
                backgroundImage={heroAbout}
                height="medium"
            />

            {/* Stats */}
            <section className="bg-gradient-primary py-12">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "1000+", label: "Satisfied Clients" },
                            { value: "4.8/5", label: "Average Rating" },
                            { value: "98%", label: "Would Recommend" },
                            { value: "20+", label: "Years of Trust" },
                        ].map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-4xl md:text-5xl font-heading font-bold text-background mb-2">
                                    {stat.value}
                                </p>
                                <p className="text-background/80 text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Client Feedback"
                        title="What Our Partners Say"
                        description="Real experiences from businesses across India who trust Wallmart Paints for their coating needs."
                    />

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                className="bg-card rounded-xl p-8 shadow-lg border border-border relative"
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
                                            className={`w-5 h-5 ${i < testimonial.rating ? "text-gold fill-gold" : "text-border"
                                                }`}
                                        />
                                    ))}
                                </div>

                                {/* Quote */}
                                <p className="text-foreground leading-relaxed mb-6 text-sm">
                                    "{testimonial.quote}"
                                </p>

                                {/* Author */}
                                <div className="border-t border-border pt-4">
                                    <p className="font-heading font-bold text-foreground">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                                    <p className="text-xs text-primary mt-1">{testimonial.industry}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Testimonial */}
            <section className="section-padding bg-light-grey">
                <div className="container-custom">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto text-center"
                    >
                        <Quote className="w-16 h-16 text-primary/20 mx-auto mb-6" />
                        <p className="text-2xl md:text-3xl font-heading text-foreground leading-relaxed mb-8">
                            "Partnering with Wallmart Paints was one of the best decisions for our construction business.
                            Their commitment to quality and customer service has helped us deliver excellence to our clients consistently."
                        </p>
                        <div>
                            <p className="font-heading font-bold text-xl text-foreground">Rajesh Kumar</p>
                            <p className="text-muted-foreground">Project Manager, Kumar Constructions Pvt. Ltd.</p>
                            <div className="flex justify-center gap-1 mt-4">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="w-6 h-6 text-gold fill-gold" />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <CTA
                title="Join Our Growing Family of Satisfied Clients"
                description="Experience the Wallmart Paints difference — quality products, expert support, and lasting relationships."
                primaryText="Get in Touch"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Testimonials;