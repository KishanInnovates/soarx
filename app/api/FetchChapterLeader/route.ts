import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const leaders = await db.chapterLeader.findMany({
            orderBy: { createdAt: "desc" },
        });

        return NextResponse.json({ status: true, data: leaders });
    } catch (error) {
        console.error("Error fetching chapter leaders:", error);
        return NextResponse.json({ status: false, message: "Failed to fetch leaders" }, { status: 500 });
    }
}
