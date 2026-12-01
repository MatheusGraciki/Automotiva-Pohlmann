import type { HTMLAttributes } from "react";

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
  const classes = ["section-heading", `section-heading--${tone}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      <p className="section-heading__eyebrow">
        <span className="section-heading__accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="section-heading__title">{title}</h2>
      {description ? (
        <p className="section-heading__description">{description}</p>
      ) : null}
    </div>
  );
}
