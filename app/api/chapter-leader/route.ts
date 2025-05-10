import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const chapterLeader = await db.chapterLeader.findMany({
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                name: true,
                slug: true,
                description: true,
                leaderName: true,
                leaderPhotoUrl: true,
                linkedinUrl: true,
                twitterUrl: true,
                instagramUrl: true,
                otherUrl: true,
                websiteUrl: true,
                createdAt: true,
                updatedAt: true
            }
        })
        return NextResponse.json({ data: chapterLeader }, { status: 200 });
    } catch (error) {
        console.error("Error Fetching Chapter Leaders : ", error)
        return NextResponse.json(
            { error: "Failed to fetch chapter leaders" },
            { status: 500 }
        );
    }
}