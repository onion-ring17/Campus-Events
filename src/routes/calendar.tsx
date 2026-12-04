import { createFileRoute } from "@tanstack/react-router";
import { CalendarRange } from "lucide-react";
import { EventCard } from "@/components/EventCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useApp } from "@/lib/app-store";
import { isPast } from "@/lib/data";
import { byDateAsc, byDateDesc, filterByCollege } from "@/lib/filters";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Event calendar — CampusEvents" },
      {
        name: "description",
        content: "Upcoming and past events at colleges and universities.",
      },
      { property: "og:title", content: "Event calendar — CampusEvents" },
      {
        property: "og:description",
        content: "See what is coming up and what already happened on campus.",
      },
    ],
  }),
  component: CalendarPage,
});

function Grid({ items }: { items: ReturnType<typeof useApp>["events"] }) {
  if (items.length === 0)
    return <p className="text-sm text-muted-foreground">Nothing here yet.</p>;
  return (
    <div className="stagger grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((e) => (
        <EventCard key={e.id} event={e} />
      ))}
    </div>
  );
}

function CalendarPage() {
  const { events, college } = useApp();
  const visible = filterByCollege(events, college);
  const upcoming = visible.filter((e) => !isPast(e.date)).sort(byDateAsc);
  const past = visible.filter((e) => isPast(e.date)).sort(byDateDesc);

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary ring-1 ring-primary/20">
          <CalendarRange className="size-5" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Calendar
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {college === "All colleges" ? "All colleges" : college}
          </p>
        </div>
      </div>
      <Tabs defaultValue="upcoming">
        <TabsList className="rounded-full p-1">
          <TabsTrigger value="upcoming" className="rounded-full">
            Upcoming ({upcoming.length})
          </TabsTrigger>
          <TabsTrigger value="past" className="rounded-full">
            Past ({past.length})
          </TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="pt-5">
          <Grid items={upcoming} />
        </TabsContent>
        <TabsContent value="past" className="pt-5">
          <Grid items={past} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
