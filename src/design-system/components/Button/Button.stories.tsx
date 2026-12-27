import { useEffect, useState } from "react";
import { ArrowRight, Save } from "lucide-react";
import { ComponentDocs } from "../../../../.storybook/ComponentDocs";
import preview from "../../../../.storybook/preview";
import { Button, type ButtonProps } from "./Button";

const excludedControls = ["startIcon", "endIcon"];

const meta = preview.meta({
  title: "Design System/Components/Button",
  component: Button,
  args: { children: "Save plan", variant: "primary", size: "medium", disabled: false },
  argTypes: {
    children: { control: "text" },
    variant: { control: "radio", options: ["primary", "secondary"] },
    size: { control: "radio", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
    startIcon: {
      control: false,
      type: { name: "other", value: "ReactElement", required: false },
      table: { type: { summary: "ReactElement" } },
      description:
        "Decorative, non-focusable icon before the label. Loading replaces it with the spinner.",
    },
    endIcon: {
      control: false,
      type: { name: "other", value: "ReactElement", required: false },
      table: { type: { summary: "ReactElement" } },
      description:
        "Decorative, non-focusable icon after the label. It stays visible while loading.",
    },
    isLoading: {
      control: "boolean",
      description:
        "Omit for the standard layout. Without a start icon, false reserves spinner space. True shows the spinner and blocks activation without removing focus.",
    },
  },
  parameters: {
    docs: {
      page: ComponentDocs,
      description: {
        component:
          "A reusable native button supporting two visual variants, three sizes, optional decorative icons, and parent-controlled loading. Designed to support keyboard interaction, visible focus indicators, stable layouts during loading, and reduced-motion preferences.",
      },
    },
  },
});

export const Playground = meta.story({
  parameters: { controls: { exclude: excludedControls } },
});

export const Primary = meta.story({
  parameters: {
    controls: {
      exclude: [...excludedControls, "variant"],
    },
  },
});

export const Secondary = meta.story({
  args: { variant: "secondary" },
  parameters: {
    controls: {
      exclude: [...excludedControls, "variant"],
    },
  },
});

function renderSizes(args: ButtonProps) {
  return (
    <div style={{ display: "grid", justifyItems: "start", gap: "var(--space-content-gap)" }}>
      {(["small", "medium", "large"] as const).map((size) => (
        <div key={size}>
          <p style={{ marginBlock: "0 var(--space-inline-gap)" }}>
            {size[0].toUpperCase() + size.slice(1)}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-inline-gap)" }}>
            <Button {...args} variant="primary" size={size} />
            <Button {...args} variant="secondary" size={size} />
          </div>
        </div>
      ))}
    </div>
  );
}

export const Sizes = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "variant", "size"] } },
  render: renderSizes,
});

export const Disabled = meta.story({
  args: { disabled: true },
  parameters: { controls: { exclude: [...excludedControls, "variant", "disabled", "isLoading"] } },
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-inline-gap)" }}>
      <Button {...args} variant="primary" disabled />
      <Button {...args} variant="secondary" disabled />
    </div>
  ),
});

export const LoadingSizes = meta.story({
  args: { isLoading: true },
  parameters: {
    controls: { exclude: [...excludedControls, "variant", "size", "isLoading", "disabled"] },
  },
  render: renderSizes,
});

function LoadingTransitionExample(args: ButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: "var(--space-content-gap)" }}>
      <label>
        <input
          type="checkbox"
          checked={isLoading}
          onChange={(event) => setIsLoading(event.currentTarget.checked)}
        />{" "}
        Loading
      </label>
      <Button {...args} isLoading={isLoading} />
    </div>
  );
}

export const LoadingTransition = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "isLoading", "disabled"] } },
  render: (args) => <LoadingTransitionExample {...args} />,
});

export const LoadingSpaceComparison = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "variant", "isLoading", "disabled"] } },
  render: (args) => (
    <div style={{ display: "grid", gap: "var(--space-content-gap)" }}>
      {(["primary", "secondary"] as const).map((variant) => (
        <div key={variant}>
          <h3>{variant === "primary" ? "Primary" : "Secondary"}</h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-content-gap)" }}>
            {([undefined, false, true] as const).map((isLoading) => (
              <div key={String(isLoading)}>
                <p style={{ marginBlock: "0 var(--space-inline-gap)" }}>
                  <code>
                    {isLoading === undefined ? "isLoading omitted" : `isLoading={${isLoading}}`}
                  </code>
                </p>
                <Button {...args} variant={variant} isLoading={isLoading} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
});

function LoadingActivationExample(args: ButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [activationCount, setActivationCount] = useState(0);

  useEffect(() => {
    if (!isLoading) return;

    const timer = window.setTimeout(() => setIsLoading(false), 5000);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  function activate() {
    setActivationCount((count) => count + 1);
    setIsLoading(true);
  }

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: "var(--space-content-gap)" }}>
      <Button {...args} disabled={false} isLoading={isLoading} onClick={activate} />
      <output>Activation count: {activationCount}</output>
    </div>
  );
}

export const LoadingActivation = meta.story({
  parameters: { controls: { exclude: [...excludedControls, "isLoading", "disabled"] } },
  render: (args) => <LoadingActivationExample {...args} />,
});

export const StartIcon = meta.story({
  parameters: { controls: { exclude: excludedControls } },
  args: { startIcon: <Save /> },
});

export const EndIcon = meta.story({
  parameters: { controls: { exclude: excludedControls } },
  args: { endIcon: <ArrowRight /> },
});

export const BothIcons = meta.story({
  parameters: { controls: { exclude: excludedControls } },
  args: { startIcon: <Save />, endIcon: <ArrowRight /> },
});

export const IconSizes = meta.story({
  args: { startIcon: <Save />, endIcon: <ArrowRight /> },
  parameters: { controls: { exclude: [...excludedControls, "variant", "size"] } },
  render: renderSizes,
});

function LoadingWithIconsExample(args: ButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: "var(--space-content-gap)" }}>
      <label>
        <input
          type="checkbox"
          checked={isLoading}
          onChange={(event) => setIsLoading(event.currentTarget.checked)}
        />{" "}
        Loading
      </label>
      <Button {...args} isLoading={isLoading} startIcon={<Save />} />
      <Button {...args} isLoading={isLoading} endIcon={<ArrowRight />} />
      <Button {...args} isLoading={isLoading} startIcon={<Save />} endIcon={<ArrowRight />} />
    </div>
  );
}

export const LoadingWithIcons = meta.story({
  args: { children: "Save this week’s training plan" },
  parameters: { controls: { exclude: [...excludedControls, "isLoading", "disabled"] } },
  render: (args) => <LoadingWithIconsExample {...args} />,
});
