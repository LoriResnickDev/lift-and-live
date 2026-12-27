import { Pencil, Plus, Settings, Trash2 } from "lucide-react";
import { ComponentDocs } from "../../../../.storybook/ComponentDocs";
import preview from "../../../../.storybook/preview";
import { Button } from "../Button/Button";
import { IconButton } from "./IconButton";

const excludedControls = ["icon"];

const meta = preview.meta({
  title: "Design System/Components/IconButton",
  component: IconButton,
  args: {
    icon: <Pencil strokeWidth="var(--icon-button-stroke-width)" />,
    "aria-label": "Edit plan",
    variant: "primary",
    size: "medium",
    disabled: false,
  },
  argTypes: {
    icon: {
      control: false,
      description: "Decorative icon. Its content must be non-interactive and non-focusable.",
      type: { name: "other", value: "ReactElement", required: true },
      table: { type: { summary: "ReactElement" } },
    },
    "aria-label": { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    size: { control: "radio", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
  },
  parameters: {
    docs: {
      page: ComponentDocs,
      description: {
        component: [
          "A square, icon-only button that shares Button's visual variants, sizing scale, and interaction states.",
          "",
          "Use a meaningful, non-empty `aria-label` that describes the action. The icon is decorative and must contain only non-interactive, non-focusable content.",
          "",
          "Lucide icons can opt in to the stroke width for the selected button size:",
          "",
          "```tsx",
          'import { Pencil } from "lucide-react";',
          "",
          "<IconButton",
          '  aria-label="Edit plan"',
          '  icon={<Pencil strokeWidth="var(--icon-button-stroke-width)" />}',
          "/>",
          "```",
          "",
          "The stroke-width token is opt-in. When the prop is omitted, icons retain their original stroke styling.",
        ].join("\n"),
      },
    },
  },
});

export const Playground = meta.story({
  parameters: { controls: { exclude: excludedControls } },
});

export const Primary = meta.story({
  parameters: {
    controls: {
      exclude: [...excludedControls, "variant"],
    },
  },
});

export const Secondary = meta.story({
  args: { variant: "secondary" },
  parameters: {
    controls: {
      exclude: [...excludedControls, "variant"],
    },
  },
});

const sizes = ["small", "medium", "large"] as const;

const rowStyle = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-inline-gap)",
} as const;

const comparisonStyle = {
  display: "grid",
  justifyItems: "start",
  gap: "var(--space-content-gap)",
} as const;

export const Sizes = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "variant", "size"] } },
  render: (args) => (
    <div style={comparisonStyle}>
      {sizes.map((size) => (
        <div key={size}>
          <p style={{ marginBlock: "0 var(--space-inline-gap)" }}>
            {size[0].toUpperCase() + size.slice(1)}
          </p>
          <div style={rowStyle}>
            <IconButton {...args} variant="primary" size={size} />
            <IconButton {...args} variant="secondary" size={size} />
          </div>
        </div>
      ))}
    </div>
  ),
});

export const Disabled = meta.story({
  args: { disabled: true },
  parameters: { controls: { exclude: [...excludedControls, "variant", "disabled"] } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton {...args} variant="primary" disabled />
      <IconButton {...args} variant="secondary" disabled />
    </div>
  ),
});

export const MatchingButtonHeights = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "size"] } },
  render: (args) => (
    <div style={comparisonStyle}>
      {sizes.map((size) => (
        <div key={size} style={rowStyle}>
          <Button variant={args.variant} size={size} disabled={args.disabled}>
            {args["aria-label"]}
          </Button>
          <IconButton {...args} size={size} />
        </div>
      ))}
    </div>
  ),
});

export const CommonIcons = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "aria-label"] } },
  render: (args) => (
    <div style={rowStyle}>
      <IconButton
        {...args}
        aria-label="Edit plan"
        icon={<Pencil strokeWidth="var(--icon-button-stroke-width)" />}
      />
      <IconButton
        {...args}
        aria-label="Add exercise"
        icon={<Plus strokeWidth="var(--icon-button-stroke-width)" />}
      />
      <IconButton
        {...args}
        aria-label="Delete exercise"
        icon={<Trash2 strokeWidth="var(--icon-button-stroke-width)" />}
      />
      <IconButton
        {...args}
        aria-label="Open settings"
        icon={<Settings strokeWidth="var(--icon-button-stroke-width)" />}
      />
    </div>
  ),
});
