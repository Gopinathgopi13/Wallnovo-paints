import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Hero from "@/components/Hero";
import SectionTitle from "@/components/SectionTitle";

import heroAbout from "@/assets/hero-about.jpg";

const contactInfo = [
    {
        icon: Phone,
        title: "Phone",
        details: ["+91 63790 01493"],
        action: "tel:+916379001493",
    },
    {
        icon: Mail,
        title: "Email",
        details: ["wallmartpaints@gmail.com"],
        action: "mailto:wallmartpaints@gmail.com",
    },
    {
        icon: MapPin,
        title: "Address",
        details: ["Plot No.147, TANSIDCO Industrial Estate", "Periyakolapadi, Chengam TK", "Tiruvannamalai DT, Tamil Nadu - 606704"],
    },
    {
        icon: Clock,
        title: "Business Hours",
        details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: Closed"],
    },
];

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        company: "",
        subject: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // Replace with your actual domain
            const response = await fetch("https://wallmartpaints.com/send-email.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const result = await response.json();
            console.log(result);

            if (result.success) {
                setSubmitted(true);
                setTimeout(() => {
                    setSubmitted(false);
                    setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        company: "",
                        subject: "",
                        message: "",
                    });
                }, 3000);
            } else {
                alert(result.message || "Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Failed to send message. Please try again later.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <main>
            {/* Hero Section */}
            <Hero
                title="Get in Touch"
                subtitle="Contact Us"
                description="Have questions? Our team is here to help. Reach out for product inquiries, technical support, or partnership opportunities."
                backgroundImage={heroAbout}
                height="medium"
            />

            {/* Contact Section */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <SectionTitle
                                subtitle="Send us a message"
                                title="Talk to Our Team"
                                align="left"
                            />

                            {submitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="bg-accent rounded-2xl p-8 text-center"
                                >
                                    <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                                    <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                                        Thank You!
                                    </h3>
                                    <p className="text-muted-foreground">
                                        We've received your message and will get back to you within 24 hours.
                                    </p>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                                                Full Name *
                                            </label>
                                            <Input
                                                id="name"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder="Your name"
                                                className="h-12"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                                                Email Address *
                                            </label>
                                            <Input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder="your@email.com"
                                                className="h-12"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div>
                                            <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                                                Phone Number *
                                            </label>
                                            <Input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                required
                                                placeholder="+91 12345 67890"
                                                className="h-12"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="company" className="block text-sm font-medium text-foreground mb-2">
                                                Company Name
                                            </label>
                                            <Input
                                                id="company"
                                                name="company"
                                                value={formData.company}
                                                onChange={handleChange}
                                                placeholder="Your company"
                                                className="h-12"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                                            Subject *
                                        </label>
                                        <Input
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            placeholder="How can we help?"
                                            className="h-12"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                                            Message *
                                        </label>
                                        <Textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            placeholder="Tell us more about your requirements..."
                                            rows={5}
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        size="lg"
                                        className="w-full bg-gradient-primary hover:opacity-90 text-lg py-6"
                                    >
                                        Send Message
                                        <Send className="ml-2 w-5 h-5" />
                                    </Button>
                                </form>
                            )}
                        </motion.div>

                        {/* Contact Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            <div>
                                <h3 className="text-2xl font-heading font-bold text-foreground mb-6">
                                    Contact Information
                                </h3>
                                <p className="text-muted-foreground mb-8">
                                    Reach out to us through any of these channels. Our team typically responds within 24 hours.
                                </p>
                            </div>

                            <div className="space-y-6">
                                {contactInfo.map((item, index) => (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="flex items-start gap-4 p-6 bg-card rounded-xl border border-border hover:shadow-lg transition-shadow"
                                    >
                                        <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                                            <item.icon className="w-6 h-6 text-primary-foreground" />
                                        </div>
                                        <div>
                                            <h4 className="font-heading font-bold text-foreground mb-2">{item.title}</h4>
                                            {item.details.map((detail, i) => (
                                                <p key={i} className="text-muted-foreground text-sm">
                                                    {item.action ? (
                                                        <a href={item.action} className="hover:text-primary transition-colors">
                                                            {detail}
                                                        </a>
                                                    ) : (
                                                        detail
                                                    )}
                                                </p>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Map Placeholder */}
                            {/* <div className="bg-muted rounded-xl overflow-hidden h-64">
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                    <div className="text-center">
                                        <MapPin className="w-12 h-12 mx-auto mb-2 text-primary" />
                                        <p className="font-medium">Google Maps Integration</p>
                                        <p className="text-sm">Mumbai, Maharashtra</p>
                                    </div>
                                </div>
                            </div> */}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="bg-gradient-hero section-padding">
                <div className="container-custom text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-background mb-4">
                            Need Immediate Assistance?
                        </h2>
                        <p className="text-background/80 mb-8 max-w-2xl mx-auto">
                            Our support team is available during business hours to help you with product selection,
                            application guidance, and any urgent requirements.
                        </p>
                        <a
                            href="tel:+916379001493"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-background text-primary rounded-lg font-medium text-lg hover:bg-background/90 transition-colors"
                        >
                            <Phone className="w-5 h-5" />
                            Call Now: +91 63790 01493
                        </a>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default Contact;