import { auth } from "@/server/auth";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { AppHeader } from "@/components/layout/app-header";
import { ScrollArea } from "@/components/ui/scroll-area";


export default async function AppLayout({
  children,
  breadcrumbs
}: Readonly<{ children: React.ReactNode, breadcrumbs: React.ReactNode }>) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: {
      disableCookieCache: true,
    }
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <AppSidebar session={session} />
      <SidebarInset className="overflow-y-hidden">
        <AppHeader breadcrumbs={breadcrumbs} />
        <ScrollArea className="h-[calc(100vh-4rem)] p-5">
          {children}
        </ScrollArea>
      </SidebarInset>
    </SidebarProvider>
  )
}