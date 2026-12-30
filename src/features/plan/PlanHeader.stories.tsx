import { Link, MemoryRouter, Route, Routes } from "react-router-dom";
import preview from "../../../.storybook/preview";
import contextualLinkStyles from "../../design-system/styles/ContextualLink.module.css";
import type { ProfileData } from "../profile/types";
import { PlanHeader } from "./PlanHeader";

function PlanHeaderExample({ profile, width }: { profile: ProfileData; width: number }) {
  return (
    <div style={{ maxInlineSize: width }}>
      <MemoryRouter initialEntries={["/plan"]}>
        <Routes>
          <Route path="/plan" element={<PlanHeader profile={profile} />} />
          <Route
            path="/profile"
            element={
              <section>
                <h2>Sample Profile</h2>
                <Link to="/plan" className={contextualLinkStyles.link}>Back to plan</Link>
              </section>
            }
          />
        </Routes>
      </MemoryRouter>
    </div>
  );
}

const meta = preview.meta({
  title: "Lift & Live/Plan/PlanHeader",
  component: PlanHeader,
  args: {
    profile: {
      ageRange: "50-59",
      experience: "beginner",
      daysPerWeek: 3,
      minutesPerSession: 30,
    },
  },
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      description: {
        component:
          "The Plan header pairs a profile summary with a contextual edit link. Follow the link to try a sample destination within the story.",
      },
    },
  },
});

export const WideLayout = meta.story({
  render: ({ profile }) => <PlanHeaderExample profile={profile} width={640} />,
});

export const NarrowLayout = meta.story({
  render: ({ profile }) => <PlanHeaderExample profile={profile} width={240} />,
});
