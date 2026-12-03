import { Moon, PanelLeftClose, PanelLeftOpen, type LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BrandLogoTile } from "@/features/queriesense/components/pixel-art";
import { navigationItems } from "@/features/queriesense/navigation";
import type { ViewKey } from "@/features/queriesense/types";
import { cn } from "@/lib/utils";

export function SidebarBrand({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
      <BrandLogoTile />
      {!collapsed && (
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[15px] font-semibold tracking-tight text-foreground">
            QuerySense <span className="text-brand-mint">AI</span>
          </p>
          <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Query Triage
          </p>
        </div>
      )}
    </div>
  );
}

export function SidebarNavItem({
  label,
  icon: Icon,
  isActive,
  collapsed = false,
  onClick,
}: {
  label: string;
  icon: LucideIcon;
  isActive: boolean;
  collapsed?: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      variant="ghost"
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
      className={cn(
        "qs-nav-link relative h-10 w-full rounded-lg text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground",
        collapsed ? "justify-center px-2" : "justify-start gap-3 px-3",
        isActive && "qs-nav-link-active font-medium text-foreground",
      )}
    >
      {isActive && !collapsed && (
        <span
          className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r bg-brand-emerald"
          aria-hidden="true"
        />
      )}
      <Icon
        className={cn(
          "size-4 shrink-0 transition-colors duration-150",
          isActive ? "text-brand-mint" : "text-muted-foreground",
        )}
        aria-hidden="true"
      />
      {!collapsed && <span className="truncate">{label}</span>}
    </Button>
  );
}

export function SidebarNavigation({
  activeView,
  collapsed = false,
  onNavigate,
  onSelectComplete,
}: {
  activeView: ViewKey;
  collapsed?: boolean;
  onNavigate: (view: ViewKey) => void;
  onSelectComplete?: () => void;
}) {
  return (
    <nav aria-label="Main navigation" className="grid gap-1">
      {navigationItems.map(({ id, label, icon }) => (
        <SidebarNavItem
          key={id}
          label={label}
          icon={icon}
          collapsed={collapsed}
          isActive={activeView === id}
          onClick={() => {
            onNavigate(id);
            onSelectComplete?.();
          }}
        />
      ))}
    </nav>
  );
}

export function SidebarPhaseBadge({ collapsed = false }: { collapsed?: boolean }) {
  return (
    <div className="rounded-lg border border-border bg-card px-3 py-2.5">
      <div className={cn("flex items-center gap-2.5", collapsed && "justify-center")}>
        <span
          className="qs-icon-tile qs-icon-emerald size-7 shrink-0 rounded-md"
          aria-hidden="true"
        >
          <Moon className="size-3.5" />
        </span>
        {!collapsed && (
          <div className="min-w-0 leading-tight">
            <p className="truncate text-xs font-medium text-foreground">QuerySense v1.0</p>
            <p className="mt-0.5 truncate text-[11px] text-muted-foreground">Support Operations</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function DesktopSidebar({
  activeView,
  collapsed,
  onToggleCollapse,
  onNavigate,
}: {
  activeView: ViewKey;
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate: (view: ViewKey) => void;
}) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:flex",
        collapsed ? "w-[76px]" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex h-[72px] items-center border-b border-sidebar-border px-4",
          collapsed ? "justify-center px-2" : "justify-between gap-2",
        )}
      >
        <SidebarBrand collapsed={collapsed} />
        {!collapsed && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="size-8 shrink-0 rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="size-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      {collapsed && (
        <div className="flex justify-center pt-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="size-8 shrink-0 rounded-lg text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <PanelLeftOpen className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-3 py-5">
        {!collapsed && (
          <p className="mb-2.5 px-3 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
            Workspace
          </p>
        )}
        <SidebarNavigation activeView={activeView} collapsed={collapsed} onNavigate={onNavigate} />
      </div>

      <div className="border-t border-sidebar-border p-3">
        <SidebarPhaseBadge collapsed={collapsed} />
      </div>
    </aside>
  );
}
