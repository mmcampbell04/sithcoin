import { Link, useLocation } from "@tanstack/react-router";

export const Header = () => {
  const location = useLocation();

  const pageTitle = location.pathname.split("/").pop();
  return (
    <header className="md:col-start-2 md:col-span-5 flex md:justify-between md:items-center pr-2">
      <h1 className="capitalize text-2xl">{pageTitle}</h1>
      <div className="flex items-center gap-1">
        {/* make this a dropdown/link? */}
        <button>Profile</button>
        <Link to="/">Logout</Link>
      </div>
    </header>
  );
};
