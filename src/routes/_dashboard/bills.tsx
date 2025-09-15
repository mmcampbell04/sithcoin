import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/bills")({
  component: BillsComponent,
});

function BillsComponent() {
  return <div>Bills here</div>;
}
