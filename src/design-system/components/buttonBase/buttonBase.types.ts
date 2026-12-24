import type { ComponentProps } from "react";

export type BaseButtonProps = Omit<
  ComponentProps<"button">,
  "children" | "dangerouslySetInnerHTML"
> & {
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
};
