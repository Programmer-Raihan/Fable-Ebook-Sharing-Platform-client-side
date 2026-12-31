"use client";
import Link from "next/link";
import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function Login() {
    const router = useRouter();
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        const { error } = await authClient.signIn.email(data);
        if (error) return setError(error.message);
        router.replace("/");
    }

    return (
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-4">
            <h1 className="text-2xl font-bold">Login</h1>
            <Input name="email" type="email" placeholder="Email" aria-label="Email" required />
            <Input name="password" type="password" placeholder="Password" aria-label="Password" required />
            {error && <p className="text-red-600">{error}</p>}
            <Button type="submit">Login</Button>
            <Button variant="secondary" onPress={() => authClient.signIn.social({ provider: "google", callbackURL: "/role" })}>
                Continue with Google
            </Button>
            <Link href="/register" className="text-center underline">New here? Register</Link>
        </form>
    );
}