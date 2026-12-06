import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";
import CTA from "@/components/CTA";

import heroProjects from "@/assets/hero-projects.jpg";
import image1 from "@/assets/projects/image1.png";
import commercial from "@/assets/projects/commercial.jpeg"
import image2 from "@/assets/projects/image2.png";
import image3 from "@/assets/projects/image3.png";
import image4 from "@/assets/projects/image4.png";
import image5 from "@/assets/projects/industrial.jpeg"
import image6 from "@/assets/projects/image5.jpeg"

const filters = ["All", "Industrial", "Residential", "Commercial"];

const projects = [
    {
        id: 5,
        // title: "Warehouse Protective Coating",
        category: "Residential",
        // coating: "Anti-Corrosive System",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image2,
    },
    {
        id: 1,
        // title: "Manufacturing Plant Flooring",
        category: "Residential",
        // coating: "Epoxy Floor Coating",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image1,
    },
    {
        id: 7,
        // title: "Shopping Mall Flooring",
        category: "Residential",
        // coating: "PU Floor System",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image6,
    },
    {
        id: 2,
        // title: "Luxury Villa Interior",
        category: "Commercial",
        // coating: "Premium Interior Emulsion",
        location: "Tiruvannamalai, Tamil Nadu",
        image: commercial,
    },
    {
        id: 3,
        // title: "Luxury Villa Interior",
        category: "Residential",
        // coating: "Premium Interior Emulsion",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image3,
    },
    {
        id: 4,
        // title: "Corporate Office Complex",
        category: "Residential",
        // coating: "Designer Texture Finish",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image4,
    },
    {
        id: 6,
        // title: "Apartment Building Exterior",
        category: "Industrial",
        // coating: "Weather-Proof Exterior",
        location: "Tiruvannamalai, Tamil Nadu",
        image: image5,
    },
];

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredProjects = activeFilter === "All"
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Our Work in Action"
                subtitle="Projects"
                description="See how our coating solutions transform spaces across various states."
                backgroundImage={heroProjects}
                height="medium"
            />

            {/* Projects Gallery */}
            <section className="section-padding">
                <div className="container-custom">
                    <SectionTitle
                        subtitle="Project Gallery"
                        title="Completed Works"
                        description="A showcase of successful projects across industrial, commercial, and residential sectors."
                    />

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-2 mb-7 md:mb-9">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                aria-pressed={activeFilter === filter}
                                className={`px-4 py-2.5 rounded-full font-medium transition-all ${activeFilter === filter
                                    ? "bg-gradient-primary text-primary-foreground"
                                    : "bg-muted text-muted-foreground hover:bg-accent"
                                    }`}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                        <AnimatePresence mode="popLayout">
                            {filteredProjects.map((project, index) => (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    className="site-card group relative overflow-hidden"
                                >
                                    <div className="aspect-[4/3] bg-muted/20">
                                        <img
                                            src={project.image}
                                            alt={project.category}
                                            className="w-full h-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                                            loading="lazy"
                                        />
                                    </div>

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-transparent" />

                                    {/* Content */}
                                    <div className="absolute inset-0 flex flex-col justify-end p-6">
                                        <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full w-fit mb-3">
                                            {project.category}
                                        </span>
                                        {/* 
                                        <h3 className="text-xl font-heading font-bold text-background mb-2">
                                        {project.title}
                                        </h3>
                                        */}
                                        {/* <p className="text-background/80 text-sm mb-1">{project.coating}</p> */}
                                        <p className="text-white/80 text-xs">{project.location}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="section-padding bg-gradient-hero">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                        {[
                            { value: "500+", label: "Projects Completed" },
                            { value: "20,000+", label: "Sq. Ft. Covered" },
                            // { value: "25", label: "States" },
                            { value: "100%", label: "Client Satisfaction" },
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

            {/* CTA */}
            <CTA
                title="Have a Project in Mind?"
                description="Let's discuss how our coating solutions can transform your space."
                primaryText="Start Your Project"
                primaryLink="/contact"
            />
        </main>
    );
};

export default Projects;
