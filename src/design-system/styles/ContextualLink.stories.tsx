import preview from "../../../.storybook/preview";
import styles from "./ContextualLink.module.css";

const meta = preview.meta({
  title: "Design System/Patterns/Contextual Link",
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        component:
          "Use this style for links that sit alongside related content. Hover over the link to see its lavender background, or press Tab to see its keyboard focus outline.",
      },
    },
  },
});

export const InContext = meta.story({
  render: () => (
    <>
      <p>
        Need to change your workout schedule?{" "}
        <a href="#contextual-link-profile-example" target="_self" className={styles.link}>
          Edit profile
        </a>
      </p>
      <p id="contextual-link-profile-example">
        <strong>Profile settings</strong>
      </p>
    </>
  ),
});
