import preview from "../../../.storybook/preview";
import styles from "./TokenStories.module.css";
import { getTokenGroups, getTokenValue } from "./tokenStoryData";

function SpacingSamples({ kind }: { kind: "primitive" | "semantic" }) {
  const tokens = getTokenGroups(kind, (name) => name.startsWith("--space-")).flatMap(
    (group) => group.tokens
  );

  return (
    <div className={styles.palette}>
      <h2 className={styles.title}>{kind === "primitive" ? "Primitive Spacing" : "Semantic Spacing"}</h2>
      <ul className={styles.grid}>
        {tokens.map(({ name, declaration }) => (
          <li key={name} className={styles.card}>
            <code>{name}</code>
            <span>{getTokenValue(declaration, kind)}</span>
            <div
              aria-hidden="true"
              style={{ borderInlineStart: "1px solid var(--color-text-secondary)" }}
            >
              <div
                style={{
                  inlineSize: `var(${name})`,
                  maxInlineSize: "100%",
                  blockSize: "var(--space-3)",
                  backgroundColor: "var(--color-brand-primary)",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const meta = preview.meta({
  title: "Design System/Foundations/Spacing",
  tags: ["!autodocs"],
  component: SpacingSamples,
});

export const PrimitiveSpacing = meta.story({ args: { kind: "primitive" } });
export const SemanticSpacing = meta.story({ args: { kind: "semantic" } });
