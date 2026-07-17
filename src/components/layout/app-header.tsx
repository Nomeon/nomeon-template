import { SidebarTrigger } from "@/components/ui/sidebar";

export function AppHeader({ breadcrumbs }: { breadcrumbs: React.ReactNode }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 border-b">
      <div className="flex items-center gap-2 px-3 h-full">
        <SidebarTrigger />
        {breadcrumbs}
      </div>
    </header>
  );
}
