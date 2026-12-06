import { useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "What We Do", path: "/what-we-do" },
    { name: "Products", path: "/products" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
];

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const menuButton = useRef<HTMLButtonElement>(null);
    const closeMenu = () => setIsOpen(false);

    return (
        <nav
            aria-label="Main navigation"
            className="fixed inset-x-0 top-0 z-50 mx-auto max-w-7xl px-3 pt-2 sm:px-6"
            onKeyDown={(event) => {
                if (event.key === "Escape" && isOpen) {
                    closeMenu();
                    menuButton.current?.focus();
                }
            }}
        >
            <div className="relative grid h-16 grid-cols-[1fr_auto] items-center rounded-2xl border border-slate-200 bg-white/95 px-2.5 shadow-[0_8px_28px_-16px_rgba(15,23,42,0.35)] backdrop-blur-md sm:px-4 lg:grid-cols-[1fr_auto_1fr]">
                <Link to="/" onClick={closeMenu} className="w-fit rounded-lg">
                    <img
                        src={`${import.meta.env.BASE_URL}wallnovo-logo.png`}
                        alt="WALLNOVO"
                        width={1280}
                        height={853}
                        className="h-[60px] w-auto origin-left object-contain max-sm:scale-125 sm:h-[62px]"
                    />
                </Link>

                <div className="hidden items-center gap-0.5 rounded-full bg-slate-100 p-1 lg:flex">
                    {navLinks.map(({ name, path }) => (
                        <NavLink
                            key={path}
                            to={path}
                            end
                            className={({ isActive }) =>
                                `whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold transition-colors xl:px-4 ${isActive
                                    ? "bg-white text-slate-950 shadow-sm"
                                    : "text-slate-600 hover:text-slate-950"
                                }`
                            }
                        >
                            {name}
                        </NavLink>
                    ))}
                </div>

                <div className="flex items-center justify-end gap-2">
                    <a
                        href="tel:+916379001493"
                        aria-label="Call +91 63790 01493"
                        className="hidden size-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 hover:bg-slate-100 lg:inline-flex"
                    >
                        <Phone className="size-4" aria-hidden="true" />
                    </a>
                    <Button asChild className="hidden h-9 rounded-full bg-slate-900 px-4 font-semibold text-white hover:bg-slate-700 sm:inline-flex">
                        <Link to="/contact" onClick={closeMenu}>
                            Get Quote <ArrowUpRight aria-hidden="true" />
                        </Link>
                    </Button>
                    <button
                        ref={menuButton}
                        type="button"
                        onClick={() => setIsOpen((open) => !open)}
                        className="inline-flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-900 hover:bg-slate-100 lg:hidden"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? "mobile-navigation" : undefined}
                    >
                        {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            id="mobile-navigation"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-xl lg:hidden"
                        >
                            {navLinks.map(({ name, path }) => (
                                <NavLink
                                    key={path}
                                    to={path}
                                    end
                                    onClick={closeMenu}
                                    className={({ isActive }) =>
                                        `block rounded-xl px-4 py-2.5 text-sm font-semibold ${isActive
                                            ? "bg-slate-100 text-slate-950"
                                            : "text-slate-600 hover:bg-slate-50"
                                        }`
                                    }
                                >
                                    {name}
                                </NavLink>
                            ))}
                            <div className="mt-2 flex flex-wrap gap-2 border-t border-slate-100 p-2">
                                <Button asChild className="flex-1 rounded-full bg-slate-900 text-white hover:bg-slate-700">
                                    <Link to="/contact" onClick={closeMenu}>Get Quote <ArrowUpRight aria-hidden="true" /></Link>
                                </Button>
                                <Button asChild variant="outline" className="flex-1 rounded-full">
                                    <a href="tel:+916379001493"><Phone aria-hidden="true" /> Call Us</a>
                                </Button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
