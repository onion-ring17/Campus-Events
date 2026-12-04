import { Link } from "@tanstack/react-router";
import { Bookmark, CalendarDays, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDate, type CollegeEvent } from "@/lib/data";
import { useApp } from "@/lib/app-store";

export function EventCard({
  event,
  className,
}: {
  event: CollegeEvent;
  className?: string;
}) {
  const { isSaved, toggleSave } = useApp();
  const saved = isSaved(event.id);

  return (
    <div className={cn("group relative", className)}>
      <Link
        to="/events/$eventId"
        params={{ eventId: event.id }}
        className="lift block overflow-hidden rounded-2xl border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-muted">
          <img
            src={event.cover}
            alt={event.title}
            loading="lazy"
            width={1280}
            height={720}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
          {/* gradient veil that deepens on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-60 transition-opacity duration-300 group-hover:opacity-90" />
          <Badge className="absolute left-3 top-3 border-0 bg-white/20 text-white backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
            {event.category}
          </Badge>
          {/* date chip */}
          <div className="absolute bottom-3 right-3 rounded-xl bg-white/90 px-2.5 py-1 text-center shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-105 dark:bg-black/70">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-primary">
              {new Date(event.date + "T00:00:00").toLocaleDateString("en-IN", {
                month: "short",
              })}
            </p>
            <p className="text-lg font-bold leading-none text-foreground">
              {new Date(event.date + "T00:00:00").getDate()}
            </p>
          </div>
        </div>
        <div className="space-y-2 p-4">
          <h3 className="line-clamp-1 font-display font-semibold transition-colors group-hover:text-primary">
            {event.title}
          </h3>
          <p className="line-clamp-1 text-sm text-muted-foreground">{event.college}</p>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="size-3.5" />
            {formatDate(event.date)} · {event.time}
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="size-3.5" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            <Badge variant="secondary">{event.scope}</Badge>
            <Badge variant="outline">
              Age {event.minAge}–{event.maxAge}
            </Badge>
            <Badge variant="outline">{event.fee}</Badge>
          </div>
        </div>
        {/* bottom accent line that grows on hover */}
        <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary via-fuchsia-500 to-rose-400 transition-transform duration-300 group-hover:scale-x-100" />
      </Link>
      <button
        type="button"
        aria-label={saved ? "Remove from saved" : "Save event"}
        onClick={() => toggleSave(event.id)}
        className={cn(
          "absolute right-3 top-3 rounded-full bg-background/90 p-2 shadow-md backdrop-blur transition-all duration-300 hover:scale-110",
          saved
            ? "animate-pop opacity-100"
            : "translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 focus:opacity-100",
        )}
      >
        <Bookmark className={cn("size-4", saved && "fill-primary text-primary")} />
      </button>
    </div>
  );
}
