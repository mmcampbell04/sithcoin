import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_dashboard/transactions")({
  component: TransactionComponent,
});

function TransactionComponent() {
  return <div>Transactions here</div>;
}
