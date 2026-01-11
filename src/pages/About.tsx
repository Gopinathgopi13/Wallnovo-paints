import { motion } from "framer-motion";
import { Target, Eye, Award, Users, Factory, Beaker, Shield, CheckCircle } from "lucide-react";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

import heroAbout from "@/assets/hero-about.jpg";

const timeline = [
    // { year: "2003", title: "Foundation", description: "Wallmart Paints was established with a vision to provide quality coatings." },
    // { year: "2008", title: "First Expansion", description: "Expanded manufacturing capacity and introduced industrial coatings line." },
    // { year: "2014", title: "ISO Certification", description: "Achieved ISO 9001:2015 certification for quality management systems." },
    // { year: "2018", title: "R&D Center", description: "Inaugurated advanced R&D facility for product innovation." },
    { year: "2025", title: "Store Opened", description: "Opened our first store in Thiruvannamalai." },
];

const values = [
    {
        icon: Award,
        title: "Quality Excellence",
        description: "We never compromise on quality. Every batch undergoes rigorous testing to meet international standards.",
    },
    {
        icon: Users,
        title: "Customer Focus",
        description: "Our customers are at the heart of everything we do. We listen, understand, and deliver.",
    },
    // {
    //     icon: Beaker,
    //     title: "Innovation",
    //     description: "Continuous R&D investment to develop cutting-edge formulations and sustainable solutions.",
    // },
    {
        icon: Shield,
        title: "Integrity",
        description: "Transparent business practices and honest relationships with all stakeholders.",
    },
];

const stats = [
    { value: "20+", label: "Years Experience" },
    { value: "500+", label: "Products" },
    { value: "1000+", label: "Happy Clients" },
    { value: "25", label: "States Covered" },
];

const About = () => {
    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Building Trust Through Quality"
                subtitle="About Us"
                description="Two decades of excellence in paint manufacturing — committed to innovation, quality, and customer satisfaction."
                backgroundImage={heroAbout}
                height="medium"
            />

            {/* Stats Section */}
            <section className="bg-gradient-primary py-12">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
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

            {/* Company Overview */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionTitle
                                subtitle="Our Story"
                                title="A Legacy of Excellence"
                                align="left"
                            />
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Wallmart paint is a professionally managed paint manufacturing company with a strong focus on research-driven formulations and customer-specific solutions. Backed by deep technical knowledge in coatings, we serve a wide range of industries across India.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                We believe in building long-term partnerships by delivering reliable products, technical support, and consistent quality.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mb-6">
                                Quality is at the core of everything we do. Our manufacturing process follows strict quality control measures at every stage—from raw material selection to finished product testing. Each batch is tested to ensure performance, durability, and compliance with industry standards.
                                innovative formulations that meet evolving market demands.
                            </p>
                            <ul className="space-y-3">
                                {["ISO 9001:2015 Certified", "Modern R&D Laboratory", "Quality Testing at Every Stage", "Sustainable Manufacturing Practices"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                        <span className="text-foreground">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-2xl overflow-hidden">
                                <img
                                    src={heroAbout}
                                    alt="Our R&D Laboratory"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-gradient-primary text-background p-6 rounded-xl shadow-xl">
                                <Factory className="w-8 h-8 mb-2" />
                                <p className="font-heading font-bold text-2xl">50,000+</p>
                                <p className="text-sm text-background/80">Sq. Ft. Facility</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="section-padding bg-light-grey">
                <div className="container-custom">
                    <div className="grid md:grid-cols-2 gap-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="bg-card p-8 md:p-10 rounded-2xl shadow-lg border border-border"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                                <Eye className="w-7 h-7 text-primary-foreground" />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                To become a trusted name in the coatings industry by delivering innovative, sustainable, and performance-oriented paint solutions.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="bg-card p-8 md:p-10 rounded-2xl shadow-lg border border-border"
                        >
                            <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-6">
                                <Target className="w-7 h-7 text-primary-foreground" />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                • To manufacture high-quality paints and coatings<br />
                                • To maintain consistent product performance<br />
                                • To offer customized solutions based on customer requirements<br />
                                • To continuously improve through research and technology
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section-padding bg-gradient-hero">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Journey"
                        title="Milestones That Define Us"
                        light
                    />
                    <div className="max-w-4xl mx-auto">
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.year}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex gap-6 mb-8 last:mb-0"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center text-primary font-heading font-bold">
                                        {item.year}
                                    </div>
                                    {index < timeline.length - 1 && (
                                        <div className="w-0.5 flex-1 bg-background/30 mt-4" />
                                    )}
                                </div>
                                <div className="flex-1 pb-8">
                                    <h3 className="font-heading font-bold text-background text-xl mb-2">{item.title}</h3>
                                    <p className="text-background/80">{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Our Values"
                        title="What Drives Us"
                        description="The principles that guide every decision we make and every product we create."
                    />
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 ">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="text-center p-6"
                            >
                                <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                                    <value.icon className="w-8 h-8 text-primary" />
                                </div>
                                <h3 className="font-heading font-bold text-foreground mb-2">{value.title}</h3>
                                <p className="text-sm text-muted-foreground">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTA
                title="Want to Partner With Us?"
                description="Join our network of satisfied clients and experience the Wallmart Paints difference."
                primaryText="Contact Our Team"
                primaryLink="/contact"
            />
        </main>
    );
};

export default About;