import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/server/auth";
import Image from "next/image";
import { AuthHeader } from "@/components/layout/auth-header";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session?.user) {
    redirect("/app");
  }

  return (
    <main className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col">
        <AuthHeader />
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-sm">
            {children}
          </div>
        </div>
      </div>
      <div className="hidden bg-muted lg:flex items-center justify-around">
        <Image
          src="/logo.svg"
          width={128}
          height={128}
          loading="eager"
          alt="Nomeon logo"
          className="h-32 w-32 dark:invert"
        />
      </div>
    </main>
  );
}
