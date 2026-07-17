import { LogoutButton } from "@/components/auth/logout-button";

export default function AppPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-5xl items-center justify-center py-12 sm:py-20">
      <div className="w-full max-w-4xl text-center">
        <p className="mb-5 text-sm font-medium text-muted-foreground">
          You are signed in.
        </p>
        <h1 className="text-balance bg-linear-to-r from-blue-600 via-teal-400 to-blue-600 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl md:text-6xl">
          Your application starts here.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
          This protected area is where your product lives. Add routes, connect
          your data, and build on the shared application shell.
        </p>

        <div className="mt-9 flex justify-center">
          <LogoutButton />
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-border bg-border text-left sm:grid-cols-3">
          <div className="bg-background p-5">
            <h2 className="font-medium">Protected by default</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              The app layout requires an active Better Auth session.
            </p>
          </div>
          <div className="bg-background p-5">
            <h2 className="font-medium">Ready for data</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Add Prisma models and server-side queries for your product.
            </p>
          </div>
          <div className="bg-background p-5">
            <h2 className="font-medium">Built to extend</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Use the sidebar and shared components as your starting point.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
