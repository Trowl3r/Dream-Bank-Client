import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/components/auth/protected-route";

export const Route = createFileRoute("/secret-content")({
  component: () => (
    <ProtectedRoute>
      <SecretContent />
    </ProtectedRoute>
  ),
});

function SecretContent() {
  return <h1>This is Top secret</h1>;
}
