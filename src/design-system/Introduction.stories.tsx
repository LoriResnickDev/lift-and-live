import { Settings } from "lucide-react";
import preview from "../../.storybook/preview";
import { Badge } from "./components/Badge/Badge";
import { Button } from "./components/Button/Button";
import { Card } from "./components/Card/Card";
import { Chip } from "./components/Chip/Chip";
import { IconButton } from "./components/IconButton/IconButton";
import styles from "./Introduction.stories.module.css";

const technologies = ["React 19", "TypeScript", "CSS Modules", "Storybook", "Vite"];

const foundations = [
  ["Colors", "Accessible color combinations organized into primitive and semantic tokens."],
  ["Typography", "Consistent font families, sizes, weights, and line heights."],
  ["Spacing", "A shared, rem-based spacing scale."],
  ["Radii & dimensions", "Consistent corner treatments and control sizes."],
];

const principles = [
  [
    "Accessibility",
    "Native HTML semantics, keyboard navigation, visible focus indicators, accessible names, color contrast, and reduced-motion support.",
  ],
  [
    "Consistency",
    "Primitive, semantic, and component-level tokens provide a consistent visual language.",
  ],
  ["Reusability", "Domain-independent components with type-safe APIs and flexible composition."],
  [
    "Maintainability",
    "Scoped CSS Modules, separation of responsibilities, and documented component behavior.",
  ],
];

function Introduction() {
  return (
    <main className={styles.overview}>
      <header className={styles.hero}>
        <h1>Lift &amp; Live Design System</h1>
        <p className={styles.subtitle}>
          A reusable, accessible component library built with React and TypeScript.
        </p>
        <p className={styles.description}>
          Developed alongside Lift &amp; Live, a fitness planning application for older adults, the
          design system is intentionally domain-independent to support reuse across applications.
        </p>
        <ul className={styles.technologies} role="list" aria-label="Technologies">
          {technologies.map((technology) => (
            <li key={technology}>
              <Chip>{technology}</Chip>
            </li>
          ))}
        </ul>
      </header>

      <section className={styles.section} aria-labelledby="overview-foundations">
        <h2 id="overview-foundations">Foundations</h2>
        <div className={styles.foundationGrid}>
          {foundations.map(([name, description]) => (
            <Card key={name} className={styles.foundation}>
              <h3>{name}</h3>
              <p>{description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="overview-components">
        <h2 id="overview-components">Components</h2>
        <p>
          Explore Button, IconButton, Badge, Chip, and Card for usage examples, API documentation,
          and interaction states.
        </p>
        <Card className={styles.showcase}>
          <div className={styles.examples}>
            <h3>Button examples</h3>
            <p>Try hover and keyboard focus. These examples have no application actions.</p>
            <div className={styles.row}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <IconButton
                aria-label="Settings button example"
                icon={<Settings strokeWidth="var(--icon-button-stroke-width)" />}
              />
            </div>
          </div>
          <div className={styles.examples}>
            <h3>Informational labels</h3>
            <div className={styles.row}>
              <Badge tone="green">Complete</Badge>
              <Badge tone="blue">Information</Badge>
              <Chip>Accessibility</Chip>
              <Chip>Documentation</Chip>
            </div>
          </div>
        </Card>
      </section>

      <section className={styles.section} aria-labelledby="overview-principles">
        <h2 id="overview-principles">Design principles</h2>
        <div className={styles.principleGrid}>
          {principles.map(([name, description]) => (
            <div key={name} className={styles.principle}>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const meta = preview.meta({
  title: "Design System/Introduction",
  component: Introduction,
  tags: ["!autodocs"],
  parameters: { controls: { disable: true }, layout: "fullscreen" },
});

export const Overview = meta.story({
  parameters: {
    actions: { disable: true },
    interactions: { disable: true },
    docs: { codePanel: false },
  },
});
