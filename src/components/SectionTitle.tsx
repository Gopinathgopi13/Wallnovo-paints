interface SectionTitleProps {
    subtitle?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    light?: boolean;
}

const SectionTitle = ({
    subtitle,
    title,
    description,
    align = "center",
    light = false,
}: SectionTitleProps) => {
    return (
        <div className={`mb-7 md:mb-9 ${align === "center" ? "text-center mx-auto max-w-3xl" : ""}`}>
            {subtitle && (
                <p
                    className={`mb-3 text-xs font-semibold uppercase tracking-[0.16em] ${light ? "text-white/80" : "text-primary"}`}
                >
                    {subtitle}
                </p>
            )}
            <h2
                className={`text-3xl md:text-4xl lg:text-[2.75rem] font-heading font-bold leading-[1.12] ${light ? "text-background" : "text-foreground"
                    }`}
            >
                {title}
            </h2>
            {description && (
                <p
                    className={`mt-3 text-base leading-relaxed ${light ? "text-background/80" : "text-muted-foreground"
                        }`}
                >
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;
