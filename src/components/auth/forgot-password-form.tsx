"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

const forgotPasswordSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
});

export function ForgotPasswordForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const forgotPasswordForm = useForm<z.infer<typeof forgotPasswordSchema>>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  async function onSubmit(data: z.infer<typeof forgotPasswordSchema>) {
    setLoading(true);

    try {
      const { error } = await authClient.requestPasswordReset({
        email: data.email,
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        toast.error("Unable to request a reset link. Please try again.");
        return;
      }

      toast.success("Password reset email sent successfully");
      router.push("/login");
    } catch {
      toast.error("Unable to request a reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      id="forgot-password-form"
      onSubmit={forgotPasswordForm.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-2xl font-bold">Forgot Password?</h1>
          <p className="text-sm text-muted-foreground text-center">
            Enter your email and we&apos;ll send you a link to reset your
            password.
          </p>
        </div>
        <Controller
          name="email"
          control={forgotPasswordForm.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel>Email</FieldLabel>
              <Input type="email" placeholder="Enter your email" {...field} />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Send Reset Link
        </Button>
      </FieldGroup>
    </form>
  );
}
