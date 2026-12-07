import type { HTMLAttributes, ReactNode } from "react";
import "./index.css";

type SectionHeadingProps = Omit<HTMLAttributes<HTMLDivElement>, "title"> & {
  description?: string;
  eyebrow: string;
  title: ReactNode;
  titleId?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  className,
  description,
  eyebrow,
  title,
  titleId,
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
      <h2 className="section-heading-title" id={titleId}>
        {title}
      </h2>
      {description ? (
        <p className="section-heading-description">{description}</p>
      ) : null}
    </div>
  );
}
