import { headers } from "next/headers";
import { ObjectId } from "mongodb";
import { auth, db } from "@/lib/auth";

export async function POST(req) {
  const session = await auth.api.getSession({ headers: await headers() });
  const { role } = await req.json();
  if (!session || !["user", "writer"].includes(role)) {
    return Response.json({ message: "Not allowed" }, { status: 403 });
  }
  await db.collection("user").updateOne(
    { _id: new ObjectId(session.user.id), roleSelected: { $ne: true }, role: { $ne: "admin" } },
    { $set: { role, roleSelected: true } }
  );
  return Response.json({ ok: true });
}