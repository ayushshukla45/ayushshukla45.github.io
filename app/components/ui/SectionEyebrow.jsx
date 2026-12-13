export default function SectionEyebrow({
  children,
  className = "text-neo-purple",
}) {
  return (
    <p
      className={`font-mono text-xs font-bold uppercase tracking-[0.2em] mb-2 ${className}`.trim()}
    >
      {children}
    </p>
  );
}

