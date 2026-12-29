const variants = {
  primary: "bg-accent text-accent-fg shadow-sm hover:brightness-110 active:brightness-95",
  secondary:
    "border border-line bg-surface text-ink hover:border-accent hover:bg-elevated hover:text-accent active:bg-elevated",
  ghost: "text-ink hover:bg-elevated hover:text-accent",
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
