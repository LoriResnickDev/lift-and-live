import preview from "../../.storybook/preview";

const meta = preview.meta({
  title: "Design System/Introduction",
  component: function Introduction({ heading }: { heading: string }) {
    return (
      <section
        aria-label={heading}
        style={{
          backgroundColor: "var(--color-background-subtle)",
          color: "var(--color-text-primary)",
          borderRadius: "var(--radius-card)",
          padding: "var(--space-content-gap)",
          fontFamily: "var(--font-family-body)",
          fontSize: "var(--font-size-body)",
          lineHeight: "var(--line-height-body)",
        }}
      >
        <h2
          style={{
            color: "var(--color-brand-primary)",
            fontSize: "var(--font-size-section-title)",
            margin: "var(--space-0)",
          }}
        >
          {heading}
        </h2>
        <p>This preview uses the shared color, spacing, typography, and radius tokens.</p>
      </section>
    );
  },
  args: { heading: "Lift & Live design system" },
  argTypes: { heading: { control: "text" } },
});

export const SharedTokens = meta.story({});
