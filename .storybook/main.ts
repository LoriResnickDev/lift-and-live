import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  storySorts: [
    {
      order: ["Design System", ["Introduction", "Foundations", "Components", "*"], "*"],
      method: "alphabetical",
      includeNames: false,
    },
  ],
});
