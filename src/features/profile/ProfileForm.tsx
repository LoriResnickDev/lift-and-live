import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "../../design-system/components/Button/Button";
import contextualLinkStyles from "../../design-system/styles/ContextualLink.module.css";
import focusStyles from "../../design-system/styles/FocusRing.module.css";
import type { ProfileData, AgeRange, Experience, DaysPerWeek } from "./types";
import { saveProfile, loadProfile, clearProfile } from "../../lib/storage";
import { saveCurrentPlanForProfile } from "../plan/planService";
import { Link } from "react-router-dom";
import "./ProfilePage.css";

const formFieldClass = `formField ${focusStyles.focusRing}`;

const ageRanges: AgeRange[] = ["40-49", "50-59", "60-69", "70+"];
const experiences: Experience[] = ["beginner", "intermediate", "advanced"];

const defaultData: ProfileData = {
  ageRange: "50-59",
  experience: "beginner",
  daysPerWeek: 3,
  minutesPerSession: 30,
};

export default function ProfileForm() {
  const [data, setData] = useState<ProfileData>(() => {
    const saved = loadProfile<ProfileData>();
    return saved ?? defaultData;
  });
  const [saveCount, setSaveCount] = useState(0);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const hasSaved = saveCount > 0;

  useEffect(() => {
    const confirmation = confirmationRef.current;
    if (saveCount === 0 || !confirmation) return;

    const overflow = confirmation.getBoundingClientRect().bottom - window.innerHeight;
    if (overflow > 0) {
      window.scrollBy({ top: overflow + 8, behavior: "instant" });
    }
  }, [saveCount]);

  function update<K extends keyof ProfileData>(key: K, value: ProfileData[K]) {
    setSaveCount(0);
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    saveProfile(data);
    saveCurrentPlanForProfile(data);
    setSaveCount((count) => count + 1);
  }

  function onReset() {
    clearProfile();
    setData(defaultData);
    setSaveCount(0);
  }

  return (
    <form className="profileForm" onSubmit={onSubmit}>
      <label>
        Age range
        <select
          value={data.ageRange}
          onChange={(e) => update("ageRange", e.target.value as AgeRange)}
          className={formFieldClass}
        >
          {ageRanges.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>

      <label>
        Experience
        <select
          value={data.experience}
          onChange={(e) => update("experience", e.target.value as Experience)}
          className={formFieldClass}
        >
          {experiences.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </label>

      <label>
        Days per week
        <select
          value={data.daysPerWeek}
          onChange={(e) => update("daysPerWeek", Number(e.target.value) as DaysPerWeek)}
          className={formFieldClass}
        >
          <option value={2}>2 days</option>
          <option value={3}>3 days</option>
          <option value={4}>4 days</option>
          <option value={5}>5 days</option>
          <option value={6}>6 days</option>
          <option value={7}>7 days</option>
        </select>
      </label>

      <label>
        Minutes per session (10–90)
        <input
          type="number"
          min={10}
          max={90}
          value={data.minutesPerSession}
          onChange={(e) => update("minutesPerSession", Number(e.target.value))}
          className={formFieldClass}
        />
      </label>

      <div style={{ display: "flex", gap: "0.75rem" }}>
        <Button variant="primary" size="small" type="submit">
          Save
        </Button>
        <Button variant="secondary" size="small" type="button" onClick={onReset}>
          Reset
        </Button>
      </div>

      <div ref={confirmationRef}>
        <div className="savedMessage" role="status">
          {hasSaved && (
            <>
              Saved <Check size="1em" aria-hidden="true" />
            </>
          )}
        </div>
        {hasSaved && (
          <Link to="/plan" className={`${contextualLinkStyles.link} profilePlanLink`}>
            See your plan
          </Link>
        )}
      </div>
    </form>
  );
}
