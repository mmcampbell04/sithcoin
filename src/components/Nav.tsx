import { Link, linkOptions } from "@tanstack/react-router";

const options = [
  linkOptions({
    to: "/overview",
    label: "Overview",
    activeOptions: { exact: true },
  }),
  linkOptions({
    to: "/transactions",
    label: "Transactions",
    activeOptions: { exact: true },
  }),
  linkOptions({
    to: "/pots",
    label: "Pots",
    activeOptions: { exact: true },
  }),
  linkOptions({
    to: "/budgets",
    label: "Budgets",
    activeOptions: { exact: true },
  }),
  linkOptions({
    to: "/bills",
    label: "Recurring Bills",
    activeOptions: { exact: true },
  }),
];

export const Nav = () => {
  return (
    <aside className="fixed bottom-0 top-auto left-0 right-0 md:static md:col-span-1 md:row-start-1 md:row-end-3 p-2 flex md:flex-col gap-2">
      <div className="hidden md:block font-family-zen text-2xl">SithCoin</div>
      <nav className="flex md:flex-col gap-2">
        {options.map((option) => {
          return (
            <Link
              key={option.to}
              {...option}
              activeProps={{ className: `font-bold` }}
            >
              {option.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};
