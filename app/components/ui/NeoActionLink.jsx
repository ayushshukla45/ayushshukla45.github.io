const VARIANT_CLASSES = {
  dark: "bg-[#111] text-white hover:bg-neo-green hover:text-[#111]",
  light: "bg-white text-[#111] hover:bg-neo-yellow",
  blue: "bg-neo-blue text-white hover:bg-[#111]",
  black: "bg-black text-white hover:bg-[#1f1f1f]",
  linkedIn: "bg-[#2563EB] text-white hover:bg-[#1D4ED8]",
  yellow: "bg-[#FFF04B] text-black hover:bg-[#facc15]",
  green: "bg-[#4ADE80] text-black hover:bg-[#22c55e]",
};

const BASE_CLASSES =
  "border-2 border-[#111] shadow-[5px_5px_0_#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover";

export default function NeoActionLink({
  variant = "light",
  className = "",
  children,
  ...props
}) {
  const variantCls = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.light;
  return (
    <a className={`${variantCls} ${BASE_CLASSES} ${className}`.trim()} {...props}>
      {children}
    </a>
  );
}

