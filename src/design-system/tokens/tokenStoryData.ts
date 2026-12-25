import primitives from "./primitives.css?raw";
import semantic from "./semantic.css?raw";

type TokenGroup = {
  name: string;
  tokens: { name: string; declaration: string }[];
};

type TokenFilter = (name: string, declaration: string) => boolean;

function readTokenGroups(css: string, includeToken: TokenFilter) {
  const groups: TokenGroup[] = [];
  let current: TokenGroup | undefined;

  // These token files use one :root block with a standalone comment before each group.
  // Declarations end in semicolons, and section comments should stay above their declarations.
  for (const match of css.matchAll(/\/\*\s*([^*]+?)\s*\*\/|(--[\w-]+)\s*:\s*([^;{}]*);/g)) {
    const [, heading, name, declaration] = match;
    if (heading) {
      current = { name: heading, tokens: [] };
      groups.push(current);
    } else {
      const value = declaration.trim();
      if (!includeToken(name, value)) continue;
      if (!current) throw new Error(`Token ${name} is missing a section comment.`);
      current.tokens.push({ name, declaration: value });
    }
  }

  return groups.filter((group) => group.tokens.length > 0);
}

export function getTokenGroups(kind: "primitive" | "semantic", includeToken: TokenFilter) {
  return readTokenGroups(kind === "primitive" ? primitives : semantic, includeToken);
}

const primitiveValues = new Map(
  readTokenGroups(primitives, () => true).flatMap(({ tokens }) =>
    tokens.map(({ name, declaration }) => [name, declaration] as const)
  )
);

export function getTokenValue(declaration: string, kind: "primitive" | "semantic") {
  if (kind === "primitive") return declaration || "Missing value";

  // Semantic tokens in this stylesheet are direct var() references to primitives.
  const reference = declaration.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1];
  if (!reference) return "Primitive reference unavailable";
  return `${reference} → ${primitiveValues.get(reference) || "Missing primitive value"}`;
}
