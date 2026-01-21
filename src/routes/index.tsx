import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ProtectedRoute } from "@/components/auth/protected-route";

export const Route = createFileRoute("/")({
  component: () => (
    <ProtectedRoute>
      <App />
    </ProtectedRoute>
  ),
});

function App() {
  const { t } = useTranslation();
  return (
    <div className="text-center">
      <h1>{t('default.welcome')}</h1>
    </div>
  );
}
