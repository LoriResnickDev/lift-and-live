import preview from "../../../.storybook/preview";
import { INTENSITY_LABEL, SESSION_TYPE_LABEL } from "./planLabels";
import { SessionCard } from "./SessionCard";

const meta = preview.meta({
  title: "Lift & Live/Plan/SessionCard",
  component: SessionCard,
  args: {
    dayOfWeek: "Monday",
    sessionType: "strength",
    sessionTypeLabel: SESSION_TYPE_LABEL.strength,
    intensity: "low",
    intensityLabel: INTENSITY_LABEL.low,
    durationMinutes: 30,
    exercises: ["goblet_squat", "bent_over_row", "glute_bridge"],
  },
  parameters: {
    controls: { disable: true },
    actions: { disable: true },
    docs: {
      description: {
        component:
          "The weekly plan uses Card, Badge, and Chip together to show a session's duration, type, intensity, and exercises.",
      },
    },
  },
});

export const TypicalSession = meta.story({
  render: (args) => (
    <ul className="sessionsGrid" style={{ maxInlineSize: 360 }}>
      <SessionCard {...args} />
    </ul>
  ),
});

export const NarrowWithLongExerciseNames = meta.story({
  args: {
    exercises: ["dumbbell_floor_press", "band_row", "band_bicep_curl", "band_tricep_pressdown"],
  },
  render: (args) => (
    <ul className="sessionsGrid" style={{ maxInlineSize: 260 }}>
      <SessionCard {...args} />
    </ul>
  ),
});
