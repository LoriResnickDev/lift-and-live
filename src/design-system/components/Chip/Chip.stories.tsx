import preview from "../../../../.storybook/preview";
import { Chip } from "./Chip";

const meta = preview.meta({
  title: "Design System/Components/Chip",
  component: Chip,
  args: { children: "TypeScript" },
  argTypes: { children: { control: "text" } },
  parameters: {
    docs: {
      description: {
        component:
          "Use Chip to label a topic or category. Keep its content informational, non-interactive, and non-focusable.",
      },
    },
  },
});

export const Playground = meta.story({});

const groupStyle = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "flex-start",
  gap: "var(--space-inline-gap)",
} as const;

export const LabelLengths = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={groupStyle}>
      <Chip>CSS</Chip>
      <Chip>React</Chip>
      <Chip>TypeScript</Chip>
      <Chip>Web accessibility</Chip>
    </div>
  ),
});

export const LongLabel = meta.story({
  args: { children: "Accessible interface documentation" },
  render: (args) => (
    <div style={{ maxInlineSize: "10rem" }}>
      <Chip {...args} />
    </div>
  ),
});

export const WrappedGroup = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ ...groupStyle, maxInlineSize: "14rem" }}>
      <Chip>React</Chip>
      <Chip>TypeScript</Chip>
      <Chip>CSS</Chip>
      <Chip>Accessibility</Chip>
      <Chip>Storybook</Chip>
    </div>
  ),
});
