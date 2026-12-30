import preview from "../../../.storybook/preview";
import { Button } from "../components/Button/Button";
import contextualLinkStyles from "./ContextualLink.module.css";
import focusStyles from "./FocusRing.module.css";

const meta = preview.meta({
  title: "Design System/Patterns/Keyboard Focus",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Buttons and contextual links include the shared focus ring. Apply the focus style directly to native controls where needed.",
      },
    },
  },
});

export const AcrossControls = meta.story({
  render: () => (
    <>
      <p>Use Tab and Shift+Tab to move between the controls and compare their focus outlines.</p>
      <form
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-content-gap)",
        }}
      >
        <label>
          Workout name{" "}
          <input type="text" defaultValue="Morning strength" className={focusStyles.focusRing} />
        </label>
        <Button type="reset" size="small">Reset example</Button>
        <a href="#keyboard-focus-details" target="_self" className={contextualLinkStyles.link}>
          About this example
        </a>
      </form>
      <p id="keyboard-focus-details">
        The shared style uses a 2px outline with a 2px offset.
      </p>
    </>
  ),
});
