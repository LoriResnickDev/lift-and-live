import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import { definePreview } from "@storybook/react-vite";
import { createElement } from "react";
import "../src/design-system/tokens/index.css";
import styles from "./storyTypography.module.css";

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  tags: ["autodocs"],
  decorators: [
    (Story, { title }) =>
      title === "Design System/Introduction"
        ? createElement(Story)
        : createElement("div", { className: styles.story }, createElement(Story)),
  ],
});
