import "./PlanPage.css";
import { Badge, type BadgeTone } from "../../design-system/components/Badge/Badge";
import { Card } from "../../design-system/components/Card/Card";
import { Chip } from "../../design-system/components/Chip/Chip";
import type { ExerciseId } from "./exercises/catalog";
import { EXERCISES } from "./exercises/catalog";

type SessionCardProps = {
  dayOfWeek: string;
  sessionType: "strength" | "cardio" | "mobility" | "recovery";
  sessionTypeLabel: string;
  intensity: "low" | "medium" | "high";
  intensityLabel: string;
  durationMinutes: number;
  exercises: ExerciseId[];
};

const sessionTypeTone: Record<SessionCardProps["sessionType"], BadgeTone> = {
  strength: "blue",
  cardio: "teal",
  mobility: "rose",
  recovery: "neutral",
};

const intensityTone: Record<SessionCardProps["intensity"], BadgeTone> = {
  low: "green",
  medium: "amber",
  high: "red",
};

export function SessionCard({
  dayOfWeek,
  sessionType,
  sessionTypeLabel,
  intensity,
  intensityLabel,
  durationMinutes,
  exercises,
}: SessionCardProps) {
  return (
    <li className="sessionCard">
      <Card>
        <div className="sessionCardInner">
          <div>
            <div className="sessionDay">{dayOfWeek}</div>
            <div className="sessionBadges">
              <Badge tone={sessionTypeTone[sessionType]}>{sessionTypeLabel}</Badge>
              <Badge tone={intensityTone[intensity]}>{intensityLabel}</Badge>
            </div>
          </div>

          <div className="sessionDuration">{durationMinutes} min</div>
        </div>

        <div className="exerciseSection">
          <div className="exerciseSectionLabel">Exercises</div>

          <div className="exerciseChips">
            {exercises.map((id) => (
              <Chip key={id}>{EXERCISES[id].name}</Chip>
            ))}
          </div>
        </div>
      </Card>
    </li>
  );
}
