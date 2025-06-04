// /app/api/DeleteChapterLeader/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db"; // adjust path based on your setup

export async function DELETE(req: Request) {
    try {
        const { id } = await req.json();

        await db.chapterLeader.delete({
            where: { id },
        });

        return NextResponse.json({ status: true, message: "Deleted successfully" });
    } catch (error) {
        console.error("Error deleting leader:", error);
        return NextResponse.json({ status: false, message: "Failed to delete" });
    }
}
