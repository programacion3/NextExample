import clsx from "clsx";

type GradientTextProps = {
  text: string;
  colors?: string[];
  size?: string;
  weight?: string;
  italic?: boolean;
  speed?: number;
  className?: string;
};

export const GradientText = ({
  text,
  colors = ["#00c6ff", "#7c3aed", "#ff4ecd", "#00c6ff"],
  size = "text-4xl",
  weight = "font-bold",
  italic = false,
  speed = 6,
  className,
}: GradientTextProps) => {
  const gradient = `linear-gradient(90deg, ${colors.join(", ")})`;

  return (
    <span
      className={clsx(
        "inline-block bg-clip-text text-transparent animate-gradient-move",
        size,
        weight,
        italic && "italic",
        className
      )}
      style={{
        backgroundImage: gradient,
        animationDuration: `${speed}s`,
      }}
    >
      {text}
    </span>
  );
};