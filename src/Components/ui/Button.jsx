const variants = {
  primary:
    "bg-accent text-accent-fg hover:opacity-90 shadow-sm",
  secondary:
    "border border-line bg-surface text-ink hover:border-accent hover:text-accent",
  ghost:
    "text-ink hover:bg-surface",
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
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
