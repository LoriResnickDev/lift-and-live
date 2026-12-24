import type { ReactElement } from "react";
import baseStyles from "../buttonBase/buttonBase.module.css";
import type { BaseButtonProps } from "../buttonBase/buttonBase.types";
import styles from "./IconButton.module.css";

export type IconButtonProps = BaseButtonProps & {
  /** Decorative icon. Its content must be non-interactive and non-focusable. */
  icon: ReactElement;
  /** A meaningful, non-empty accessible name that describes the action. */
  "aria-label": string;
};

/** A square button for an icon-only action. */
export function IconButton({
  icon,
  variant = "primary",
  size = "medium",
  type = "button",
  className,
  ref,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={[baseStyles.button, baseStyles[variant], styles.button, styles[size], className]
        .filter(Boolean)
        .join(" ")}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </button>
  );
}
