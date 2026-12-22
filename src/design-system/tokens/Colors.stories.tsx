import { useState } from "react";
import preview from "../../../.storybook/preview";
import styles from "./Colors.stories.module.css";
import primitives from "./primitives.css?raw";
import semantic from "./semantic.css?raw";

type ColorGroup = {
  name: string;
  tokens: { name: string; declaration: string }[];
};

function readColorGroups(css: string, isColor: (name: string) => boolean) {
  const groups: ColorGroup[] = [];
  let current: ColorGroup | undefined;

  // These token files use one :root block with a standalone comment before each group.
  // Declarations end in semicolons, and section comments should stay above their declarations.
  for (const match of css.matchAll(/\/\*\s*([^*]+?)\s*\*\/|(--[\w-]+)\s*:\s*([^;{}]*);/g)) {
    const [, heading, name, declaration] = match;
    if (heading) {
      current = { name: heading, tokens: [] };
      groups.push(current);
    } else if (isColor(name)) {
      if (!current) throw new Error(`Color token ${name} is missing a section comment.`);
      current.tokens.push({ name, declaration: declaration.trim() });
    }
  }

  return groups.filter((group) => group.tokens.length > 0);
}

// Primitive color names use palette prefixes. Semantic color names share the --color- prefix.
const primitiveGroups = readColorGroups(primitives, (name) => /^--(?:purple|neutral)-/.test(name));
const semanticGroups = readColorGroups(semantic, (name) => name.startsWith("--color-"));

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
        className={styles.swatch}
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
