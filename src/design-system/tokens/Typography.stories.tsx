import preview from "../../../.storybook/preview";
import styles from "./TokenStories.module.css";
import { getTokenGroups, getTokenValue } from "./tokenStoryData";

const typographyGroups = [
  { heading: "Font families", prefix: "--font-family-", property: "fontFamily" },
  { heading: "Font sizes", prefix: "--font-size-", property: "fontSize" },
  { heading: "Font weights", prefix: "--font-weight-", property: "fontWeight" },
  { heading: "Line heights", prefix: "--line-height-", property: "lineHeight" },
] as const;

const roleSamples: Record<string, string> = {
  body: "A weekly plan built around your goals.",
  heading: "Your training plan",
  caption: "Updated after your last session",
  label: "Training days per week",
  "page-title": "Weekly plan",
  "section-title": "Strength sessions",
};

function TypographySamples({ kind }: { kind: "primitive" | "semantic" }) {
  return (
    <div className={styles.palette}>
      <h2 className={styles.title}>
        {kind === "primitive" ? "Primitive Typography" : "Semantic Typography"}
      </h2>
      {typographyGroups.map(({ heading, prefix, property }) => {
        const tokens = getTokenGroups(kind, (name) => name.startsWith(prefix)).flatMap(
          (group) => group.tokens
        );

        return (
          <section key={prefix}>
            <h3 className={styles.groupTitle}>{heading}</h3>
            <ul className={styles.grid}>
              {tokens.map(({ name, declaration }) => (
                <li key={name} className={styles.card}>
                  <code>{name}</code>
                  <span>{getTokenValue(declaration, kind)}</span>
                  <p style={{ margin: "var(--space-0)", [property]: `var(${name})` }}>
                    {kind === "semantic"
                      ? (roleSamples[name.slice(prefix.length)] ?? "Your weekly training plan")
                      : "Your weekly training plan"}
                    {property === "lineHeight" && (
                      <>
                        <br />
                        Build strength at your pace.
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const meta = preview.meta({
  title: "Design System/Foundations/Typography",
  tags: ["!autodocs"],
  component: TypographySamples,
});

export const PrimitiveTypography = meta.story({ args: { kind: "primitive" } });
export const SemanticTypography = meta.story({ args: { kind: "semantic" } });
