import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  storySorts: [
    (left, right) =>
      Number(right.id === "design-system-introduction--overview") -
      Number(left.id === "design-system-introduction--overview"),
  ],
});
