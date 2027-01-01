const BASE = process.env.NEXT_PUBLIC_SERVER_URL || "";

export async function getEbooks(query = "") {
  if (!BASE) return null;

  try {
    const url = `${BASE}/api/ebooks${query ? `?${query}` : ""}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) return null;

    const data = await res.json();
    return Array.isArray(data) ? data : data.ebooks || [];
  } catch {
    return null;
  }
}

export async function getEbookById(id) {
  if (!BASE || !id) return null;

  try {
    const res = await fetch(`${BASE}/api/ebooks/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}