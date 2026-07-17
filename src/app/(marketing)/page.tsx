import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6 py-20 sm:px-8">
      <div className="w-full max-w-5xl text-center">
        <p className="mb-5 text-sm font-medium text-muted-foreground">
          An opinionated, full-stack Next.js template
        </p>
        <h1 className="text-balance bg-linear-to-r from-blue-600 via-teal-400 to-blue-600 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
          {"{{PROJECT_NAME}}'s starter template"}
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
          A focused foundation for building authenticated web applications
          without starting from a blank screen.
        </p>

        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/register"
            className={cn(
              buttonVariants({ size: "lg", variant: "default" }),
              "px-6",
            )}
          >
            Create an account
          </Link>
          <Link
            href="/login"
            className={cn(
              buttonVariants({ size: "lg", variant: "outline" }),
              "px-6",
            )}
          >
            Log in
          </Link>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border bg-border text-left sm:grid-cols-3">
          <div className="bg-background p-5">
            <h2 className="font-medium">Authentication</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Foundation for accounts, sessions, and access control.
            </p>
          </div>
          <div className="bg-background p-5">
            <h2 className="font-medium">Database</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              PostgreSQL and Prisma for a reliable data layer.
            </p>
          </div>
          <div className="bg-background p-5">
            <h2 className="font-medium">UI foundation</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Shadcn/UI components as a starting point, with sensible defaults.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
