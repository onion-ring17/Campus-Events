import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useApp } from "@/lib/app-store";
import { Sparkles } from "lucide-react";
import {
  CATEGORIES,
  CATEGORY_COVER,
  COLLEGES,
  type Category,
  type EventScope,
} from "@/lib/data";

export const Route = createFileRoute("/host")({
  head: () => ({
    meta: [
      { title: "Host an event — CampusEvents" },
      {
        name: "description",
        content: "Publish your college event with dates, venue, entry rules and contacts.",
      },
      { property: "og:title", content: "Host an event — CampusEvents" },
      {
        property: "og:description",
        content: "Publish your college event in a couple of minutes.",
      },
    ],
  }),
  component: HostPage,
});

function HostPage() {
  const { addEvent, user } = useApp();
  const navigate = useNavigate();
  const [f, setF] = useState({
    title: "",
    college: user?.college ?? "",
    category: "" as Category | "",
    date: "",
    time: "",
    venue: "",
    description: "",
    fee: "Free",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    scope: "Inter-college" as EventScope,
    minAge: "17",
    maxAge: "30",
  });

  const set = (k: keyof typeof f, v: string) => setF({ ...f, [k]: v });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.title.trim() || !f.college || !f.category || !f.date || !f.venue.trim()) {
      { toast.error("Fill in title, college, category, date and venue."); return; }
    }
    const id = `${f.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const category = f.category as Category;
    addEvent({
      id,
      title: f.title.trim(),
      college: f.college,
      category,
      date: f.date,
      time: f.time || "TBA",
      venue: f.venue.trim(),
      description: f.description.trim() || "Details will be shared soon.",
      fee: f.fee.trim() || "Free",
      cover: CATEGORY_COVER[category],
      photos: [CATEGORY_COVER[category]],
      contactName: f.contactName.trim() || "Organising team",
      contactEmail: f.contactEmail.trim() || "—",
      contactPhone: f.contactPhone.trim() || "—",
      scope: f.scope,
      minAge: Number(f.minAge) || 15,
      maxAge: Number(f.maxAge) || 60,
    });
    toast.success("Event published.");
    navigate({ to: "/events/$eventId", params: { eventId: id } });
  };

  return (
    <div className="animate-fade-up max-w-2xl space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 text-primary ring-1 ring-primary/20">
          <Sparkles className="size-5" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Host an event
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Everything you enter shows up on the event card and its detail page.
          </p>
        </div>
      </div>

      <form onSubmit={submit} className="space-y-5">
        <div className="space-y-2">
          <Label htmlFor="title">Event title</Label>
          <Input id="title" value={f.title} onChange={(e) => set("title", e.target.value)} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label>College</Label>
            <Select value={f.college} onValueChange={(v) => set("college", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select college" />
              </SelectTrigger>
              <SelectContent>
                {COLLEGES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={f.category} onValueChange={(v) => set("category", v)}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={f.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="time">Time</Label>
            <Input
              id="time"
              placeholder="06:00 PM"
              value={f.time}
              onChange={(e) => set("time", e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="venue">Venue</Label>
          <Input id="venue" value={f.venue} onChange={(e) => set("venue", e.target.value)} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="desc">Description</Label>
          <Textarea
            id="desc"
            rows={4}
            value={f.description}
            onChange={(e) => set("description", e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label>Who can enter</Label>
            <Select value={f.scope} onValueChange={(v) => set("scope", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Inter-college">Inter-college</SelectItem>
                <SelectItem value="Own college only">Own college only</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="minAge">Min age</Label>
            <Input
              id="minAge"
              inputMode="numeric"
              value={f.minAge}
              onChange={(e) => set("minAge", e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="maxAge">Max age</Label>
            <Input
              id="maxAge"
              inputMode="numeric"
              value={f.maxAge}
              onChange={(e) => set("maxAge", e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="cn">Contact name</Label>
            <Input id="cn" value={f.contactName} onChange={(e) => set("contactName", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ce">Contact email</Label>
            <Input id="ce" value={f.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cp">Contact phone</Label>
            <Input id="cp" value={f.contactPhone} onChange={(e) => set("contactPhone", e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="fee">Entry fee</Label>
          <Input id="fee" value={f.fee} onChange={(e) => set("fee", e.target.value)} />
        </div>

        <Button
          type="submit"
          size="lg"
          className="rounded-full bg-gradient-to-r from-primary to-fuchsia-500 shadow-md shadow-primary/25 transition-transform hover:scale-105"
        >
          Publish event
        </Button>
      </form>
    </div>
  );
}
