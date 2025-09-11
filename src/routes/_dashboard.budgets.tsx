import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/budgets")({
  component: BudgetsComponent,
});

function BudgetsComponent() {
  return <div>Budgets here</div>;
}
