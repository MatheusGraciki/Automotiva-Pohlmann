import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import "./index.css";

type ButtonVariant = "primary" | "outline";

type SharedButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
};

type LinkButtonProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    disabled?: never;
    href: string;
  };

type NativeButtonProps = SharedButtonProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "disabled"
  > & {
    disabled?: boolean;
    href?: never;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

function getButtonClasses(variant: ButtonVariant, className?: string) {
  return ["button", `button-${variant}`, className].filter(Boolean).join(" ");
}

export function Button(props: ButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      children,
      href,
      className,
      variant = "primary",
      ...linkProps
    } = props;

    return (
      <a
        className={getButtonClasses(variant, className)}
        href={href}
        {...linkProps}
      >
        {children}
      </a>
    );
  }

  const {
    children,
    className,
    disabled,
    type = "button",
    variant = "primary",
    href,
    ...buttonProps
  } = props;

  void href;

  return (
    <button
      className={getButtonClasses(variant, className)}
      disabled={disabled}
      type={type}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
