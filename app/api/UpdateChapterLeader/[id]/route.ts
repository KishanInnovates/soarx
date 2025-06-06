import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const body = await req.json()
        const {
            name,
            description,
            leaderName,
            leaderPhotoUrl,
            linkedinUrl,
            twitterUrl,
            instagramUrl,
            otherUrl,
            websiteUrl,
        } = body

        if (!name || !leaderName || !leaderPhotoUrl) {
            return NextResponse.json({ success: false, message: "Required fields missing" }, { status: 400 })
        }

        const updatedLeader = await db.chapterLeader.update({
            where: {
                id: params.id
            },
            data: {
                name,
                description,
                leaderName,
                leaderPhotoUrl,
                linkedinUrl,
                twitterUrl,
                instagramUrl,
                otherUrl,
                websiteUrl,
            },
        })

        return NextResponse.json({ success: true, data: updatedLeader }, { status: 200 })
    } catch (error) {
        console.error("Error:", error)
        return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 })
    }
} 