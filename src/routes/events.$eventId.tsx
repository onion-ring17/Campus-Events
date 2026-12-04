import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bookmark,
  CalendarDays,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useApp } from "@/lib/app-store";
import { formatDate, isPast } from "@/lib/data";

export const Route = createFileRoute("/events/$eventId")({
  head: () => ({
    meta: [
      { title: "Event details — CampusEvents" },
      {
        name: "description",
        content: "Full details, photos, entry conditions and contacts for a campus event.",
      },
      { property: "og:title", content: "Event details — CampusEvents" },
      {
        property: "og:description",
        content: "Photos, entry conditions and organiser contacts for this campus event.",
      },
    ],
  }),
  component: EventDetail,
});

function EventDetail() {
  const { eventId } = Route.useParams();
  const { events, isSaved, toggleSave, user, hydrated } = useApp();
  const event = events.find((e) => e.id === eventId);

  if (!event) {
    return (
      <div className="animate-fade-up py-16 text-center">
        <h1 className="font-display text-xl font-semibold">Event not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {hydrated ? "This event may have been removed." : "Loading…"}
        </p>
        <Button asChild className="mt-6 rounded-full">
          <Link to="/">Back home</Link>
        </Button>
      </div>
    );
  }

  const saved = isSaved(event.id);
  const eligible =
    user &&
    user.age >= event.minAge &&
    user.age <= event.maxAge &&
    (event.scope === "Inter-college" || user.college === event.college);

  return (
    <article className="animate-fade-up mx-auto max-w-4xl space-y-8">
      <Link
        to="/"
        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="transition-transform group-hover:-translate-x-1">←</span> Back to
        events
      </Link>

      {/* Hero image with gradient veil */}
      <div className="group relative overflow-hidden rounded-3xl border border-border">
        <img
          src={event.cover}
          alt={event.title}
          width={1280}
          height={720}
          className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <Badge className="border-0 bg-white/20 text-white backdrop-blur-md">
            {event.category}
          </Badge>
          <Badge className="border-0 bg-white/20 text-white backdrop-blur-md">
            {event.scope}
          </Badge>
          {isPast(event.date) && (
            <Badge className="border-0 bg-black/50 text-white backdrop-blur-md">
              Past event
            </Badge>
          )}
        </div>
      </div>

      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            {event.title}
          </h1>
          <p className="mt-1 text-muted-foreground">{event.college}</p>
        </div>
        <Button
          variant={saved ? "default" : "outline"}
          onClick={() => toggleSave(event.id)}
          className="gap-2 rounded-full transition-transform hover:scale-105"
        >
          <Bookmark className={cn("size-4", saved && "fill-current")} />
          {saved ? "Saved" : "Save event"}
        </Button>
      </header>

      <div className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: CalendarDays, label: "Date", value: formatDate(event.date) },
          { icon: Clock, label: "Time", value: event.time },
          { icon: MapPin, label: "Venue", value: event.venue },
          { icon: ShieldCheck, label: "Entry fee", value: event.fee },
        ].map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="lift rounded-2xl border border-border bg-card p-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              <Icon className="size-3.5 text-primary" /> {label}
            </div>
            <p className="font-display mt-1.5 text-sm font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <section className="space-y-2">
        <h2 className="font-display text-xl font-bold">About this event</h2>
        <p className="leading-relaxed text-muted-foreground">{event.description}</p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Conditions to enter</h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            •{" "}
            {event.scope === "Inter-college"
              ? "Open to students from any college or university, with a valid student ID."
              : `Open only to students of ${event.college}.`}
          </li>
          <li>
            • Participants must be between {event.minAge} and {event.maxAge} years old.
          </li>
          <li>• Registration closes 24 hours before the event starts.</li>
        </ul>
        {user ? (
          <p
            className={cn(
              "animate-fade-in rounded-2xl border p-4 text-sm font-medium",
              eligible
                ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                : "border-destructive/40 bg-destructive/10 text-foreground",
            )}
          >
            {eligible
              ? `🎉 You're eligible, ${user.name.split(" ")[0]}.`
              : "Based on your profile you don't meet the entry conditions for this event."}
          </p>
        ) : (
          <p className="rounded-2xl border border-border bg-muted p-4 text-sm text-muted-foreground">
            Log in to check whether you meet the entry conditions.
          </p>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Photos</h2>
        <div className="stagger grid gap-3 sm:grid-cols-3">
          {event.photos.map((p, i) => (
            <img
              key={i}
              src={p}
              alt={`${event.title} photo ${i + 1}`}
              loading="lazy"
              width={1280}
              height={720}
              className="lift aspect-[4/3] w-full rounded-2xl border border-border object-cover"
            />
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold">Contact</h2>
        <div className="stagger grid gap-3 sm:grid-cols-3">
          {[
            { icon: UserIcon, value: event.contactName },
            { icon: Mail, value: event.contactEmail },
            { icon: Phone, value: event.contactPhone },
          ].map(({ icon: Icon, value }, i) => (
            <div
              key={i}
              className="lift flex items-center gap-2 rounded-2xl border border-border bg-card p-4 text-sm"
            >
              <Icon className="size-4 shrink-0 text-primary" />
              <span className="truncate">{value}</span>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
