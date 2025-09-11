import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  return (
    <div className="bg-black min-h-screen text-white flex justify-center items-center flex-col gap-1.5">
      <div className="flex justify-center items-center flex-col gap-0.25">
        <h1 className="font-family-zen  text-5xl md:text-8xl">SithCoin</h1>
        <p>Financing the Empire for a long, long time</p>
      </div>
      <div className="flex flex-col items-center gap-1">
        <img
          src="./src/assets/death-star.png"
          alt="Death Star Icon"
          className="invert mx-auto w-4 h-4"
        />
        <p className="text-center text-xs">Still under construction...</p>
        <Link to="/overview" className="border-white border-2 p-0.5 rounded">
          Enter
        </Link>
      </div>
    </div>
  );
}
