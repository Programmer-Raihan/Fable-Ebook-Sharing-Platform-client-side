"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const roles = [
  ["user", "Reader"],
  ["writer", "Writer"],
  ["admin", "Admin"],
];

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState("user");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const formData = new FormData(e.currentTarget);

      const result = await authClient.signIn.email({
        email: formData.get("email"),
        password: formData.get("password"),
      });

      if (result.error) {
        setError(result.error.message);
        return;
      }

      const session = await authClient.getSession();
      const actualRole = session.data?.user?.role;

      if (actualRole !== role) {
        await authClient.signOut();
        setError("Selected role does not match your account.");
        return;
      }

      router.replace("/");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-sm flex-col gap-5 rounded-2xl border p-6 shadow-sm"
    >
      <div className="text-center">
        <h1 className="font-serif text-3xl font-bold">Welcome Back</h1>
        <p className="mt-2 text-sm text-default-500">
          Login to your Fable account
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium">Login as</p>

        <div className="grid grid-cols-3 gap-2">
          {roles.map(([value, label]) => (
            <label
              key={value}
              className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border p-3 text-xs transition sm:text-sm ${
                role === value
                  ? "border-indigo-500 bg-indigo-50 font-semibold text-indigo-700"
                  : "border-default-200 hover:bg-default-100"
              }`}
            >
              <input
                type="radio"
                name="role"
                value={value}
                checked={role === value}
                onChange={() => setRole(value)}
                className="accent-indigo-600"
              />
              {label}
            </label>
          ))}
        </div>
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
        New here?{" "}
        <Link
          href="/register"
          className="font-semibold text-indigo-600"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}