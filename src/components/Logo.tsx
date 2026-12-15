import emblemFull from "../assets/emblem-full.png";
import emblemMark from "../assets/emblem-mark.png";

interface LogoProps {
  size?: number;
  variant?: "full" | "mark";
  light?: boolean;
}

/**
 * Veena Paliwal Foundation official emblem:
 * renders the transparent PNG emblem mark or full emblem lockup.
 */
export default function Logo({ size = 120, variant = "full", light = false }: LogoProps) {
  const filterCls = light ? "brightness-0 invert" : "";

  if (variant === "mark") {
    return (
      <img
        src={emblemMark}
        alt="Veena Paliwal Foundation emblem"
        width={size}
        height={Math.round((size * 344) / 360)}
        style={{ width: size, height: "auto" }}
        className={`block shrink-0 select-none object-contain ${filterCls}`}
        draggable={false}
      />
    );
  }

  const fullWidth = Math.round(size * 1.55);
  return (
    <img
      src={emblemFull}
      alt="Veena Paliwal Foundation — Seva • Empowerment • Transformation"
      width={fullWidth}
      height={Math.round((fullWidth * 546) / 640)}
      style={{ width: fullWidth, maxWidth: "100%", height: "auto" }}
      className={`mx-auto block shrink-0 select-none object-contain ${filterCls}`}
      draggable={false}
    />
  );
}
