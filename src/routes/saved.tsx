import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-store";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved events — CampusEvents" },
      { name: "description", content: "The campus events you bookmarked." },
      { property: "og:title", content: "Saved events — CampusEvents" },
      { property: "og:description", content: "The campus events you bookmarked." },
    ],
  }),
  component: SavedPage,
});

function SavedPage() {
  const { events, saved, hydrated } = useApp();
  const items = events.filter((e) => saved.includes(e.id));

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary ring-1 ring-primary/20">
          <Bookmark className="size-5" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Saved
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Hover any event and tap the bookmark icon to save it here.
          </p>
        </div>
      </div>
      {hydrated && items.length === 0 ? (
        <div className="animate-fade-in flex flex-col items-center gap-4 rounded-3xl border border-dashed border-border py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-muted">
            <Bookmark className="size-6 text-muted-foreground" />
          </span>
          <div>
            <p className="font-display font-semibold">Nothing saved yet</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Bookmark events you like and they'll show up here.
            </p>
          </div>
          <Button
            asChild
            className="rounded-full bg-gradient-to-r from-primary to-fuchsia-500 shadow-md shadow-primary/25"
          >
            <Link to="/">Browse events</Link>
          </Button>
        </div>
      ) : (
        <div className="stagger grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      )}
    </div>
  );
}
