
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import { toast } from "react-toastify";

const API = process.env.NEXT_PUBLIC_SERVER_URL;

export default function BookmarkButton({ ebookId }) {
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        fetch(`${API}/api/bookmarks/${ebookId}`, {
            credentials: "include",
        })
            .then(async (res) => {
                if (res.status === 401) return;
                if (!res.ok) throw new Error();

                const data = await res.json();
                setSaved(data.bookmarked);
            })
            .catch(() => toast.error("Failed to check bookmark"))
            .finally(() => setLoading(false));
    }, [ebookId]);

    async function handleBookmark() {
        try {
            const res = await fetch(`${API}/api/bookmarks/${ebookId}`, {
                method: saved ? "DELETE" : "POST",
                credentials: "include",
            });

            if (res.status === 401) {
                router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
                return;
            }

            if (!res.ok) throw new Error();

            setSaved(!saved);
            toast.success(saved ? "Bookmark removed" : "Bookmarked successfully");
         } catch (error) {
            console.error("Bookmark error:", error);
            toast.error(error.message);
        }
}

return (
    <Button
        variant="bordered"
        isDisabled={loading}
        onPress={handleBookmark}
    >
        {loading ? "Loading..." : saved ? "Remove Bookmark" : "Bookmark"}
    </Button>
);
}
