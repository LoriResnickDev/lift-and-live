import preview from "../../../.storybook/preview";
import styles from "./TokenStories.module.css";
import { getTokenGroups, getTokenValue } from "./tokenStoryData";

function RadiusSamples({ kind }: { kind: "primitive" | "semantic" }) {
  const tokens = getTokenGroups(kind, (name) => name.startsWith("--radius-")).flatMap(
    (group) => group.tokens
  );

  return (
    <div className={styles.palette}>
      <h2 className={styles.title}>
        {kind === "primitive" ? "Primitive Border Radii" : "Semantic Border Radii"}
      </h2>
      <ul className={styles.grid}>
        {tokens.map(({ name, declaration }) => (
          <li key={name} className={styles.card}>
            <code>{name}</code>
            <span>{getTokenValue(declaration, kind)}</span>
            <div
              aria-hidden="true"
              style={{
                boxSizing: "border-box",
                inlineSize: "var(--space-16)",
                maxInlineSize: "100%",
                aspectRatio: "1",
                border: "1px solid var(--color-brand-primary)",
                borderRadius: `var(${name})`,
                backgroundColor: "var(--color-action-secondary)",
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

const meta = preview.meta({
  title: "Design System/Foundations/Border Radii",
  tags: ["!autodocs"],
  component: RadiusSamples,
});

export const PrimitiveBorderRadii = meta.story({ args: { kind: "primitive" } });
export const SemanticBorderRadii = meta.story({ args: { kind: "semantic" } });
