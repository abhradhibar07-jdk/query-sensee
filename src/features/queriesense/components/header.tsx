import { useState } from "react";
import {
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  CircleAlert,
  Inbox,
  Menu,
  Search,
  Settings2,
  ShieldCheck,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import {
  SidebarBrand,
  SidebarNavigation,
  SidebarPhaseBadge,
} from "@/features/queriesense/components/sidebar";
import { navigationItems } from "@/features/queriesense/navigation";
import type { ViewKey } from "@/features/queriesense/types";

export function SearchField({
  value,
  onChange,
  placeholder = "Search tickets, queries...",
  ariaLabel = "Search tickets and queries",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
}) {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
      <Input
        aria-label={ariaLabel}
        className="qs-recessed h-9 rounded-lg pl-9 pr-9 text-sm placeholder:text-muted-foreground/80"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-md text-muted-foreground hover:text-foreground"
        >
          <X className="size-3.5" aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}

export function GlobalHeader({
  activeView,
  searchValue,
  onSearchChange,
  onNavigate,
}: {
  activeView: ViewKey;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onNavigate: (view: ViewKey) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentLabel = navigationItems.find((item) => item.id === activeView)?.label ?? "Overview";

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="flex min-h-[72px] flex-wrap items-center gap-3 px-5 py-3 md:px-8">
        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="qs-btn-secondary size-9 rounded-lg lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="size-4" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="flex flex-col border-sidebar-border bg-sidebar px-4 pb-5 pt-10"
          >
            <SheetTitle className="mb-6 text-left">
              <SidebarBrand />
            </SheetTitle>
            <div className="flex-1 overflow-y-auto">
              <SidebarNavigation
                activeView={activeView}
                onNavigate={onNavigate}
                onSelectComplete={() => setMobileMenuOpen(false)}
              />
            </div>
            <div className="pt-4">
              <SidebarPhaseBadge />
            </div>
          </SheetContent>
        </Sheet>

        <div className="hidden min-w-36 sm:block">
          <p className="text-[11px] text-muted-foreground">
            Workspace <span className="px-1 text-border">/</span>
          </p>
          <p className="text-sm font-medium text-foreground">{currentLabel}</p>
        </div>

        <div className="order-3 w-full sm:order-none sm:mx-auto sm:w-[min(38vw,420px)]">
          <SearchField value={searchValue} onChange={onSearchChange} />
        </div>

        <div className="ml-auto flex items-center gap-2 sm:ml-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="relative size-9 rounded-lg border border-border bg-card text-muted-foreground hover:border-brand-mint/35 hover:bg-forest-elevated hover:text-foreground"
                aria-label="Notifications"
                title="Notifications"
              >
                <Bell className="size-4" aria-hidden="true" />
                <span
                  className="absolute right-2 top-2 size-1.5 rounded-full bg-[#c98f3d] ring-2 ring-card"
                  aria-hidden="true"
                />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 rounded-lg border-border bg-popover">
              <DropdownMenuLabel className="text-xs font-semibold">Notifications</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => onNavigate("tickets")}>
                <CircleAlert className="text-[#e0aa5c]" aria-hidden="true" />
                <span>Open billing tickets ready for review</span>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onNavigate("analytics")}>
                <ChartNoAxesCombined className="text-brand-mint" aria-hidden="true" />
                <span>Category & status breakdown updated</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className="h-9 gap-2 rounded-lg border border-border bg-card pl-1.5 pr-2.5 text-foreground hover:border-brand-mint/35 hover:bg-forest-elevated"
                aria-label="Admin profile menu"
              >
                <span
                  className="flex size-6 items-center justify-center rounded-md border border-brand-emerald/35 bg-brand-emerald/15 text-xs font-semibold text-brand-mint"
                  aria-hidden="true"
                >
                  A
                </span>
                <span className="hidden text-sm font-medium sm:inline">Admin</span>
                <ChevronDown className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-lg border-border bg-popover">
              <DropdownMenuLabel>Support Operations</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled>
                <ShieldCheck aria-hidden="true" />
                <span>Administrator role</span>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onNavigate("my-tickets")}>
                <Inbox aria-hidden="true" />
                <span>My Tickets</span>
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => onNavigate("settings")}>
                <Settings2 aria-hidden="true" />
                <span>Workspace settings</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
