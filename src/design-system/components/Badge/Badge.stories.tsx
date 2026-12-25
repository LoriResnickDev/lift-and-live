import preview from "../../../../.storybook/preview";
import { Badge, type BadgeTone } from "./Badge";

const examples = [
  { tone: "blue", label: "Information" },
  { tone: "rose", label: "Featured" },
  { tone: "teal", label: "In progress" },
  { tone: "neutral", label: "Draft" },
  { tone: "green", label: "Complete" },
  { tone: "amber", label: "Needs review" },
  { tone: "red", label: "Needs attention" },
] satisfies { tone: BadgeTone; label: string }[];

const meta = preview.meta({
  title: "Design System/Components/Badge",
  component: Badge,
  args: { tone: "neutral", children: "Draft" },
  argTypes: {
    tone: { control: "select", options: examples.map(({ tone }) => tone) },
    children: { control: "text" },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Use Badge for a short, informational status or category label. Its content must be non-interactive and non-focusable. Use descriptive text so the meaning is clear independently of the tone.",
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

export const Tones = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={groupStyle}>
      {examples.map(({ tone, label }) => (
        <Badge key={tone} tone={tone}>
          {label}
        </Badge>
      ))}
    </div>
  ),
});

export const LongLabel = meta.story({
  args: { tone: "amber", children: "Waiting for a final review before publishing" },
  render: (args) => (
    <div style={{ maxInlineSize: "10rem" }}>
      <Badge {...args} />
    </div>
  ),
});

export const WrappedGroup = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ ...groupStyle, maxInlineSize: "14rem" }}>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="rose">Featured</Badge>
      <Badge tone="teal">In progress</Badge>
      <Badge tone="amber">Waiting for a final review</Badge>
      <Badge tone="blue">Information</Badge>
    </div>
  ),
});
