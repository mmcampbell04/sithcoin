import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Header } from "../components/Header";
import { Nav } from "../components/Nav";

export const Route = createFileRoute("/_dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  return (
    <div className="grid grid-cols-1 grid-rows-[2rem_auto] md:grid-rows-[6rem_auto] md:grid-cols-4 lg:grid-cols-6 gap-2 min-h-screen">
      <Header />
      <Nav />

      <main className="md:col-start-2 md:col-span-3 lg:col-span-5">
        <Outlet />
      </main>
    </div>
  );
}
