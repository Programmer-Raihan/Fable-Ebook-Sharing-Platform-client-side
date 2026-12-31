"use client";
import Link from "next/link";
import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function Register() {
    const router = useRouter();
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        const { name, email, password, confirm } = Object.fromEntries(new FormData(e.currentTarget));
        if (password !== confirm) return setError("Passwords do not match");
        const { error } = await authClient.signUp.email({ name, email, password });
        if (error) return setError(error.message);
        router.replace("/role");
    }

    return (
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-4">
            <h1 className="text-2xl font-bold">Create account</h1>
            <Input name="name" placeholder="Full name" aria-label="Full name" required />
            <Input name="email" type="email" placeholder="Email" aria-label="Email" required />
            <Input name="password" type="password" placeholder="Password" aria-label="Password" minLength={8} required />
            <Input name="confirm" type="password" placeholder="Confirm password" aria-label="Confirm password" required />
            {error && <p className="text-red-600">{error}</p>}
            <Button type="submit">Register</Button>
            <Button variant="secondary" onPress={() => authClient.signIn.social({ provider: "google", callbackURL: "/role" })}>
                Continue with Google
            </Button>
            <Link href="/login" className="text-center underline">Already have an account? Login</Link>
        </form>
    );
}