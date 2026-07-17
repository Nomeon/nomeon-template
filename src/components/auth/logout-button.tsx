"use client";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    try {
      const { error } = await authClient.signOut();

      if (error) {
        toast.error("Failed to sign out. Please try again.");
        return;
      }

      router.push("/");
    } catch {
      toast.error("Failed to sign out. Please try again.");
    }
  }

  return <Button onClick={handleLogout}>Sign Out</Button>;
}
