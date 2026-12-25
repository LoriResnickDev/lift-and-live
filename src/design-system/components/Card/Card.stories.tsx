import preview from "../../../../.storybook/preview";
import { Badge } from "../Badge/Badge";
import { Button } from "../Button/Button";
import { Chip } from "../Chip/Chip";
import { Card, type CardProps } from "./Card";

const meta = preview.meta({
  title: "Design System/Components/Card",
  component: Card,
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Card provides a background, border, corner radius, and padding for related content. The consumer chooses the content structure, typography, spacing, and placement. Card does not add a focus stop. Interactive children retain their own semantics and keyboard behavior.",
      },
    },
  },
});

function renderCard(args: CardProps) {
  return (
    <div style={{ maxInlineSize: "24rem" }}>
      <Card {...args} />
    </div>
  );
}

export const Basic = meta.story({
  render: renderCard,
  args: {
    children: (
      <>
        <h2>Project overview</h2>
        <p>Find the latest project details and reference materials.</p>
      </>
    ),
  },
});

const rowStyle = {
  display: "flex",
  flexWrap: "wrap",
  gap: "var(--space-inline-gap)",
} as const;

export const WithActions = meta.story({
  render: renderCard,
  args: {
    children: (
      <>
        <h2>Document settings</h2>
        <p>Choose whether to keep your changes.</p>
        <div style={rowStyle}>
          <Button>Save changes</Button>
          <Button variant="secondary">Cancel</Button>
        </div>
      </>
    ),
  },
});

export const WithBadgesAndChips = meta.story({
  render: renderCard,
  args: {
    children: (
      <>
        <h2>Interface guidelines</h2>
        <p>Reference material for building accessible interfaces.</p>
        <div style={rowStyle}>
          <Badge tone="green">Published</Badge>
          <Chip>Accessibility</Chip>
          <Chip>Documentation</Chip>
        </div>
      </>
    ),
  },
});

export const CardGroup = meta.story({
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 14rem), 1fr))",
        gap: "var(--space-content-gap)",
        maxInlineSize: "64rem",
      }}
    >
      <Card>
        <h2>Getting started</h2>
        <p>Find the basics and set up your workspace.</p>
      </Card>
      <Card>
        <h2>Resources</h2>
        <p>Browse guides, templates, and reference material.</p>
      </Card>
      <Card>
        <h2>Support</h2>
        <p>Find help with common questions.</p>
      </Card>
    </div>
  ),
});
