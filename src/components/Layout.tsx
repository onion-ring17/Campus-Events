import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bookmark,
  CalendarDays,
  GraduationCap,
  Home,
  LogOut,
  Moon,
  PlusCircle,
  Sparkles,
  Sun,
  User as UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AuthDialog } from "@/components/AuthDialog";
import { COLLEGES } from "@/lib/data";
import { useApp } from "@/lib/app-store";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home", icon: Home },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/saved", label: "Saved", icon: Bookmark },
  { to: "/host", label: "Host an event", icon: PlusCircle },
] as const;

function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="relative flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-rose-500 text-white shadow-lg shadow-fuchsia-500/30 transition-transform duration-300 hover:rotate-6 hover:scale-105">
        <GraduationCap className="size-5" />
        <Sparkles className="absolute -right-1 -top-1 size-3.5 text-amber-300" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight">
          Campus
          <span className="text-gradient">Events</span>
        </span>
      )}
    </span>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const { theme, toggleTheme, college, setCollege, user, logout } = useApp();
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-sidebar-border bg-sidebar/80 backdrop-blur-xl p-4 md:flex">
        <Link to="/" className="mb-8 px-2 transition-transform hover:scale-[1.02]">
          <Logo />
        </Link>
        <nav className="flex flex-col gap-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-200",
                "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1",
              )}
              activeProps={{
                className:
                  "bg-gradient-to-r from-primary/15 to-fuchsia-500/10 text-sidebar-accent-foreground font-semibold hover:translate-x-0",
              }}
            >
              <Icon className="size-4 transition-transform duration-200 group-hover:scale-110" />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-3">
          <div className="rounded-2xl bg-gradient-to-br from-primary/10 via-fuchsia-500/10 to-transparent p-4 ring-1 ring-primary/15">
            <p className="font-display text-sm font-semibold">Hosting something?</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Publish your event in under a minute.
            </p>
            <Button asChild size="sm" className="mt-3 w-full rounded-full shadow-md shadow-primary/25">
              <Link to="/host">
                <PlusCircle className="size-4" /> Create event
              </Link>
            </Button>
          </div>
          <p className="px-3 text-xs text-muted-foreground">
            Events by students, for students.
          </p>
        </div>
      </aside>

      <div className="md:pl-60">
        <header className="glass sticky top-0 z-20 flex flex-wrap items-center gap-2 border-b border-border/60 px-4 py-3 md:px-8">
          <Link to="/" className="md:hidden">
            <Logo compact />
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Select value={college} onValueChange={setCollege}>
              <SelectTrigger className="w-[190px] rounded-full">
                <SelectValue placeholder="Choose your college" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All colleges">All colleges</SelectItem>
                {COLLEGES.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2 rounded-full">
                    <UserIcon className="size-4" />
                    <span className="hidden sm:inline">
                      {user.name.split(" ")[0]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>
                    {user.name}
                    <span className="block text-xs font-normal text-muted-foreground">
                      {user.college} · {user.age} yrs
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="size-4" /> Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                size="sm"
                onClick={() => setAuthOpen(true)}
                className="rounded-full bg-gradient-to-r from-primary to-fuchsia-500 shadow-md shadow-primary/25 transition-transform hover:scale-105"
              >
                Log in
              </Button>
            )}

            <Button
              variant="outline"
              size="icon"
              aria-label="Toggle dark mode"
              onClick={toggleTheme}
              className="rounded-full transition-transform hover:rotate-12"
            >
              {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </Button>
          </div>
        </header>

        {/* Mobile nav */}
        <nav className="flex gap-1 overflow-x-auto border-b border-border/60 px-4 py-2 md:hidden">
          {NAV.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: to === "/" }}
              className="flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors"
              activeProps={{
                className:
                  "bg-gradient-to-r from-primary/15 to-fuchsia-500/10 text-accent-foreground font-semibold",
              }}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>

        <main className="px-4 py-6 md:px-8 md:py-10">{children}</main>
      </div>

      <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
    </div>
  );
}
