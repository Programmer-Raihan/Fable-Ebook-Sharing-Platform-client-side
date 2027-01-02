
"use client";

import Link from "next/link";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const redirect = searchParams.get("redirect");
  const destination =
    redirect?.startsWith("/browse/") && !redirect.startsWith("//")
      ? redirect
      : "/";

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { email, password } = Object.fromEntries(
        new FormData(e.currentTarget)
      );

      const { error } = await authClient.signIn.email({ email, password });

      if (error) {
        setError(error.message);
        return;
      }

      router.replace(destination);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-sm flex-col gap-5 rounded-2xl border p-6 shadow-sm"
    >
      <div className="text-center">
        <h1 className="font-serif text-3xl font-bold">Welcome Back</h1>
        <p className="mt-2 text-sm text-default-500">
          Login to your Fable account.
        </p>
      </div>

      <Input
        name="email"
        type="email"
        label="Email"
        placeholder="Enter your email"
        isRequired
      />

      <Input
        name="password"
        type="password"
        label="Password"
        placeholder="Enter your password"
        isRequired
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button
        type="submit"
        isDisabled={loading}
        className="w-full bg-indigo-600 font-semibold text-white"
      >
        {loading ? "Logging in..." : "Login"}
      </Button>

      <p className="text-center text-sm text-default-500">
        New here?{" "}
        <Link
          href={`/register${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ""}`}
          className="font-semibold text-indigo-600"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<p className="text-center">Loading...</p>}>
      <LoginForm />
    </Suspense>
  );
}
