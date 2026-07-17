"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { passwordSchema } from "@/lib/password";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";

const resetSchema = z
  .object({
    newPassword: passwordSchema,
    confirmNewPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords do not match",
    path: ["confirmNewPassword"],
  });

export function ResetPasswordForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? undefined;

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing token");
      router.push("/login");
    }
  }, [router, token]);

  const resetForm = useForm<z.infer<typeof resetSchema>>({
    resolver: zodResolver(resetSchema),
    defaultValues: {
      newPassword: "",
      confirmNewPassword: "",
    },
  });

  async function onSubmit(data: z.infer<typeof resetSchema>) {
    setLoading(true);

    try {
      const { error } = await authClient.resetPassword({
        newPassword: data.newPassword,
        token,
      });

      if (error) {
        toast.error(
          "Unable to reset your password. Please request a new link.",
        );
        return;
      }

      toast.success("Password reset successfully!", {
        description: "Please log in with your new password.",
      });
      router.push("/login");
    } catch {
      toast.error("Unable to reset your password. Please request a new link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form id="reset-password-form" onSubmit={resetForm.handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-2xl font-bold">Create an account</h1>
          <p className="text-sm text-muted-foreground text-center">
            Enter your details to create a new account.
          </p>
        </div>
        <Controller
          name="newPassword"
          control={resetForm.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>New Password</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder="Enter your new password"
                autoComplete="off"
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
        <Controller
          name="confirmNewPassword"
          control={resetForm.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Confirm New Password</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder="Confirm your new password"
                autoComplete="off"
              />
              {fieldState.error && (
                <FieldError>{fieldState.error.message}</FieldError>
              )}
            </Field>
          )}
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Reset Password
        </Button>
      </FieldGroup>
    </form>
  );
}
