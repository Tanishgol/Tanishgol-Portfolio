const variants = {
  primary: "bg-accent text-accent-fg hover:opacity-90 shadow-sm",
  secondary:
    "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
  ghost: "text-ink hover:bg-elevated",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-button px-5 py-2.5 text-sm font-semibold transition duration-[180ms] ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
