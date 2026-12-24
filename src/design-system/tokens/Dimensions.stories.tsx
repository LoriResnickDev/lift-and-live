import preview from "../../../.storybook/preview";
import styles from "./TokenStories.module.css";
import { getTokenGroups, getTokenValue } from "./tokenStoryData";

function DimensionSamples({ kind }: { kind: "primitive" | "semantic" }) {
  const prefix = kind === "primitive" ? "--dimension-" : "--size-button-";
  const tokens = getTokenGroups(kind, (name) => name.startsWith(prefix)).flatMap(
    (group) => group.tokens
  );

  return (
    <div className={styles.palette}>
      <h2 className={styles.title}>
        {kind === "primitive" ? "Primitive Dimensions" : "Semantic Dimensions"}
      </h2>
      <p style={{ margin: 0 }}>
        Dimensions in <code>rem</code> scale with the root font size. Button uses the semantic sizes
        as minimum heights, so it can grow with its content. IconButton uses the same sizes for both
        width and height.
      </p>
      <ul className={styles.grid}>
        {tokens.map(({ name, declaration }) => (
          <li key={name} className={styles.card}>
            <code>{name}</code>
            <span>{getTokenValue(declaration, kind)}</span>
            <div aria-hidden="true" style={{ minInlineSize: 0, overflow: "auto" }}>
              <div
                style={{
                  boxSizing: "border-box",
                  inlineSize: `var(${name})`,
                  blockSize: `var(${name})`,
                  border: "1px solid var(--color-brand-primary)",
                  backgroundColor: "var(--color-action-secondary)",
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
  title: "Design System/Foundations/Dimensions",
  tags: ["!autodocs"],
  component: DimensionSamples,
});

export const PrimitiveDimensions = meta.story({ args: { kind: "primitive" } });
export const SemanticDimensions = meta.story({ args: { kind: "semantic" } });
