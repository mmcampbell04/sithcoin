import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/pots")({
  component: PotsComponent,
});

function PotsComponent() {
  return <div>Pots here</div>;
}
