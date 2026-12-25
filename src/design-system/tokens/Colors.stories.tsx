import { useState } from "react";
import preview from "../../../.storybook/preview";
import swatchStyles from "./Colors.stories.module.css";
import styles from "./TokenStories.module.css";
import { getTokenGroups } from "./tokenStoryData";

// Color primitives are authored as hex literals. Named colors, aliases, and CSS color
// functions would need an expanded filter if the palette adopts them.
const hexColor = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const primitiveGroups = getTokenGroups("primitive", (_, declaration) => hexColor.test(declaration));
const semanticGroups = getTokenGroups("semantic", (name) => name.startsWith("--color-"));

function ColorSwatch({ name, primitive }: { name: string; primitive?: string }) {
  const [value, setValue] = useState<string>();

  function readValue(swatch: HTMLDivElement | null) {
    if (!swatch) return;
    const computed = getComputedStyle(swatch);
    const tokenValue = computed.getPropertyValue(name).trim();
    setValue(
      tokenValue && CSS.supports("background-color", tokenValue)
        ? computed.backgroundColor
        : "Missing or unresolved color"
    );
  }

  return (
    <li className={styles.card}>
      <div
        aria-hidden="true"
        className={swatchStyles.swatch}
        ref={readValue}
        style={{ backgroundColor: `var(${name})` }}
      />
      <code>{name}</code>
      <span>{value ?? "Reading color…"}</span>
      {primitive && (
        <span>
          Primitive <code>{primitive}</code>
        </span>
      )}
    </li>
  );
}

function ColorPalette({ kind }: { kind: "primitive" | "semantic" }) {
  const groups = kind === "primitive" ? primitiveGroups : semanticGroups;

  return (
    <div className={styles.palette}>
      <h2 className={styles.title}>{kind === "primitive" ? "Primitive Colors" : "Semantic Colors"}</h2>
      {groups.length === 0 && <p>No color token declarations found.</p>}
      {groups.map(({ name, tokens }) => (
        <section key={name}>
          <h3 className={styles.groupTitle}>{name}</h3>
          <ul className={styles.grid}>
            {tokens.map(({ name, declaration }) => (
              <ColorSwatch
                key={name}
                name={name}
                primitive={
                  kind === "semantic"
                    ? (declaration.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1] ?? "Reference unavailable")
                    : undefined
                }
              />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const meta = preview.meta({
  title: "Design System/Foundations/Colors",
  tags: ["!autodocs"],
  component: ColorPalette,
});

export const PrimitiveColors = meta.story({ args: { kind: "primitive" } });
export const SemanticColors = meta.story({ args: { kind: "semantic" } });
