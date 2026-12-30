import { createBrowserRouter, replace } from "react-router-dom";
import Layout from "./Layout";
import NotFoundPage from "./NotFoundPage";
import SafetyPrivacyPage from "./SafetyPrivacyPage";
import ProfilePage from "../features/profile/ProfilePage";
import PlanPage from "../features/plan/PlanPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, loader: () => replace("/profile") },
      { path: "profile", element: <ProfilePage /> },
      { path: "plan", element: <PlanPage /> },
      { path: "safety-privacy", element: <SafetyPrivacyPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
