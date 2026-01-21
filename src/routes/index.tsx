import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRoute } from "@/components/auth/protected-route";

export const Route = createFileRoute("/")({
  component: () => (
    <ProtectedRoute>
      <App />
    </ProtectedRoute>
  ),
});

function App() {
  return (
    <div className="text-center">
      <h1>Hello Dream Bank</h1>
    </div>
  );
}
