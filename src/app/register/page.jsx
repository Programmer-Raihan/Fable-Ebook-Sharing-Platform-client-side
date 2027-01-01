"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { name, email, password, confirm } = Object.fromEntries(
        new FormData(e.currentTarget)
      );

      if (password !== confirm) {
        setError("Passwords do not match.");
        return;
      }

      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      router.replace("/role");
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
        <h1 className="font-serif text-3xl font-bold">Create Account</h1>
        <p className="mt-2 text-sm text-default-500">
          Join Fable and discover your next story.
        </p>
      </div>

      <Input
        name="name"
        label="Full Name"
        placeholder="Enter your full name"
        isRequired
      />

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
        placeholder="Minimum 8 characters"
        minLength={8}
        isRequired
      />

      <Input
        name="confirm"
        type="password"
        label="Confirm Password"
        placeholder="Re-enter your password"
        isRequired
      />

      {error && <p className="text-sm text-red-500">{error}</p>}

      <Button
        type="submit"
        isDisabled={loading}
        className="w-full bg-indigo-600 font-semibold text-white"
      >
        {loading ? "Creating account..." : "Register"}
      </Button>

      <div className="text-center text-xs text-default-400">OR</div>

      <Button
        type="button"
        variant="bordered"
        className="w-full"
        onPress={() =>
          authClient.signIn.social({
            provider: "google",
            callbackURL: "/role",
          })
        }
      >
        Continue with Google
      </Button>

      <p className="text-center text-sm text-default-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-indigo-600">
          Login
        </Link>
      </p>
    </form>
  );
}