import preview from "../../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Design System/Components/Button",
  component: Button,
  args: { children: "Save plan", variant: "primary", size: "medium", disabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    size: { control: "radio", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
  },
});

export const Playground = meta.story({});

export const Primary = meta.story({});

export const Secondary = meta.story({ args: { variant: "secondary" } });

export const Sizes = meta.story({
  parameters: { controls: { exclude: ["variant", "size"] } },
  render: (args) => (
    <div style={{ display: "grid", justifyItems: "start", gap: "var(--space-content-gap)" }}>
      {(["small", "medium", "large"] as const).map((size) => (
        <div key={size}>
          <p style={{ marginBlock: "0 var(--space-inline-gap)" }}>
            {size[0].toUpperCase() + size.slice(1)}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-inline-gap)" }}>
            <Button {...args} variant="primary" size={size} />
            <Button {...args} variant="secondary" size={size} />
          </div>
        </div>
      ))}
    </div>
  ),
});

export const Disabled = meta.story({
  args: { disabled: true },
  parameters: { controls: { exclude: ["variant", "disabled"] } },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-inline-gap)" }}>
      <Button {...args} variant="primary" disabled />
      <Button {...args} variant="secondary" disabled />
    </div>
  ),
});
