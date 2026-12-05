import type { HTMLAttributes } from "react";
import "./index.css";

type SectionHeadingProps = HTMLAttributes<HTMLDivElement> & {
  description?: string;
  eyebrow: string;
  title: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  className,
  description,
  eyebrow,
  title,
  tone = "light",
  ...props
}: SectionHeadingProps) {
  const classes = ["section-heading", `section-heading-${tone}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      <p className="section-heading-eyebrow">
        <span className="section-heading-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-heading-title">{title}</h2>
      {description ? (
        <p className="section-heading-description">{description}</p>
      ) : null}
    </div>
  );
}
