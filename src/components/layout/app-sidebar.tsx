"use client";

import * as React from "react";
import { Home, Map, PieChart } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { NavMain } from "./nav-main";
import Image from "next/image";
import Link from "next/link";
import { NavUser } from "./nav-user";
import { Session } from "@/lib/auth-client";

// Sample data for the navigation items, check shadcn/ui for more examples
const nav = {
  navMain: [
    {
      title: "Home",
      url: "#",
      icon: Home,
    },
    {
      title: "Analytics",
      url: "#",
      icon: PieChart,
    },
    {
      title: "Projects",
      url: "#",
      icon: Map,
    },
  ],
};

export function AppSidebar({
  session,
  ...props
}: React.ComponentProps<typeof Sidebar> & { session: Session }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/app" />}>
              <Image
                src="/logo.svg"
                alt="Nomeon logo"
                width={16}
                height={16}
                className="size-8 p-1 dark:invert"
              />
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="font-medium">{"{{PROJECT_NAME}}"}</span>
                <span className="">Template</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={nav.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={session.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
