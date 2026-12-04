import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CalendarDays, PartyPopper, Sparkles } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/app-store";
import { CATEGORIES, isPast, type Category } from "@/lib/data";
import { byDateAsc, filterByCollege } from "@/lib/filters";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusEvents — Events at your college" },
      {
        name: "description",
        content:
          "Browse hackathons, music nights, dance offs, sports cups and startup expos happening at colleges and universities.",
      },
      { property: "og:title", content: "CampusEvents — Events at your college" },
      {
        property: "og:description",
        content: "Browse and save events happening at colleges and universities.",
      },
    ],
  }),
  component: Home,
});

function Row({ children }: { children: React.ReactNode }) {
  return (
    <div className="stagger -mx-1 flex snap-x gap-5 overflow-x-auto px-1 pb-3">
      {children}
    </div>
  );
}

function Home() {
  const { events, college, user } = useApp();
  const visible = filterByCollege(events, college).filter((e) => !isPast(e.date));
  const upcoming = [...visible].sort(byDateAsc);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="animate-fade-up relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-primary/10 via-fuchsia-500/8 to-transparent px-6 py-10 md:px-12 md:py-14">
        <div className="aurora" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" />
            {user ? `Welcome back, ${user.name.split(" ")[0]}` : "Your campus, live"}
          </span>
          <h1 className="font-display mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Discover what's on at{" "}
            <span className="text-gradient">
              {college === "All colleges" ? "campuses near you" : college}
            </span>
          </h1>
          <p className="mt-3 max-w-xl text-muted-foreground md:text-lg">
            Hackathons, battle of the bands, dance offs and founder expos —
            all in one place, all curated for your college.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-gradient-to-r from-primary via-fuchsia-500 to-rose-500 shadow-lg shadow-primary/30 transition-transform hover:scale-105"
            >
              <Link to="/calendar">
                Explore events <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full transition-transform hover:scale-105"
            >
              <Link to="/host">Host an event</Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-6 text-sm">
            <span className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-primary">
                {upcoming.length}
              </span>
              <span className="text-muted-foreground">upcoming events</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-fuchsia-500">
                {CATEGORIES.length}
              </span>
              <span className="text-muted-foreground">categories</span>
            </span>
            <span className="flex items-center gap-2">
              <PartyPopper className="size-5 text-rose-500" />
              <span className="text-muted-foreground">free entry options</span>
            </span>
          </div>
        </div>
      </section>

      {/* Happening soon */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display flex items-center gap-2 text-xl font-bold">
            <CalendarDays className="size-5 text-primary" />
            Happening soon
          </h2>
          <Link
            to="/calendar"
            className="group flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            View all
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        {upcoming.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No upcoming events for this college yet.
          </p>
        ) : (
          <Row>
            {upcoming.slice(0, 10).map((e) => (
              <EventCard
                key={e.id}
                event={e}
                className="w-[280px] shrink-0 snap-start sm:w-[320px]"
              />
            ))}
          </Row>
        )}
      </section>

      {CATEGORIES.map((cat: Category) => {
        const list = upcoming.filter((e) => e.category === cat);
        if (list.length === 0) return null;
        return (
          <section key={cat}>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-6 w-1.5 rounded-full bg-gradient-to-b from-primary to-fuchsia-500" />
              <h2 className="font-display text-xl font-bold">{cat}</h2>
              <span className="h-px flex-1 bg-gradient-to-r from-border to-transparent" />
            </div>
            <Row>
              {list.map((e) => (
                <EventCard
                  key={e.id}
                  event={e}
                  className="w-[280px] shrink-0 snap-start sm:w-[320px]"
                />
              ))}
            </Row>
          </section>
        );
      })}
    </div>
  );
}
