"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GoogleIcon, MicrosoftIcon } from "@/components/icons";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data: z.infer<typeof loginSchema>) {
    setLoading(true);

    try {
      const { error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
        rememberMe: true,
      });

      if (error) {
        loginForm.setError("password", {
          message: "Invalid email or password",
        });
        return;
      }

      router.push("/app");
    } catch {
      toast.error("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleSocialLogin(provider: "google" | "microsoft") {
    setLoading(true);

    try {
      const { error } = await authClient.signIn.social({
        provider,
      });

      if (error) {
        toast.error("Unable to continue with this provider. Please try again.");
      }
    } catch {
      toast.error("Unable to continue with this provider. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form id="login-form" onSubmit={loginForm.handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="flex flex-col gap-2 items-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-muted-foreground text-center">
            Enter your email and password to access your account.
          </p>
        </div>
        <Controller
          name="email"
          control={loginForm.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your email"
                autoComplete="email"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="password"
          control={loginForm.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <div className="flex items-center justify-between">
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <Link href="/forgot-password" className="text-sm text-primary">
                  Forgot password?
                </Link>
              </div>
              <Input
                {...field}
                id={field.name}
                aria-invalid={fieldState.invalid}
                placeholder="Enter your password"
                type="password"
                autoComplete="current-password"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Login
        </Button>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field
          orientation="horizontal"
          className="w-full grid grid-cols-2 gap-2"
        >
          <Button
            type="button"
            variant="outline"
            onClick={() => handleSocialLogin("google")}
          >
            <GoogleIcon />
            Google
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => handleSocialLogin("microsoft")}
          >
            <MicrosoftIcon />
            Microsoft
          </Button>
        </Field>
        <FieldDescription className="text-center">
          Don&apos;t have an account?
          <Button variant="link">
            <Link href="/register">Sign up</Link>
          </Button>
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
