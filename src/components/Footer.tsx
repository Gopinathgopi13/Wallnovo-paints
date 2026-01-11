import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";
import logo from "@/assets/wallmart_dummy_logo.png";

const Footer = () => {
    return (
        <footer className="bg-foreground text-background">
            <div className="container-custom section-padding">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {/* Company Info */}
                    <div>
                        <div className="flex items-center gap-2 mb-6">
                            <img src={logo} alt="Wallmart Paints" className="h-28 w-auto" />
                        </div>
                        <p className="text-background/70 text-sm leading-relaxed mb-6">
                            Leading manufacturer of high-quality decorative and industrial paints in India.
                            Committed to innovation, durability, and superior finish.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Linkedin, Twitter, Instagram].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {["About Us", "What We Do", "Products", "Projects", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link
                                        to={`/${item.toLowerCase().replace(" ", "-").replace("-us", "")}`}
                                        className="text-background/70 hover:text-primary-light transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Products */}
                    {/* <div>
                        <h3 className="font-heading font-bold text-lg mb-6">Our Products</h3>
                        <ul className="space-y-3">
                            {[
                                "Decorative Paints",
                                "Industrial Coatings",
                                "Epoxy Floor Coatings",
                                "PU Coatings",
                                "Anti-Corrosive Paints",
                                "Specialty Coatings",
                            ].map((item) => (
                                <li key={item}>
                                    <Link
                                        to="/products"
                                        className="text-background/70 hover:text-primary-light transition-colors text-sm"
                                    >
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div> */}

                    {/* Contact Info */}
                    <div>
                        <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary-light mt-0.5 flex-shrink-0" />
                                <span className="text-background/70 text-sm">
                                    Plot No.147, TANSIDCO Industrial Estate,<br />
                                    Periyakolapadi, Chengam to,<br />
                                    Thiruvannamalai Dt, Tamil Nadu - 606704
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary-light flex-shrink-0" />
                                <a href="tel:+911234567890" className="text-background/70 hover:text-primary-light transition-colors text-sm">
                                    +91 63790 01493
                                </a>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary-light flex-shrink-0" />
                                <a href="mailto:info@wallmartpaints.com" className="text-background/70 hover:text-primary-light transition-colors text-sm">
                                    wallmartpaints@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-background/50 text-sm">
                        © {new Date().getFullYear()} Wallmart Paints. All rights reserved.
                    </p>
                    {/* <div className="flex gap-6">
                        <a href="#" className="text-background/50 hover:text-primary-light transition-colors text-sm">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-background/50 hover:text-primary-light transition-colors text-sm">
                            Terms of Service
                        </a>
                    </div> */}
                </div>
            </div>
        </footer>
    );
};

export default Footer;
