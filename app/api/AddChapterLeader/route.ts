import { NextResponse } from "next/server"
import { db } from "@/lib/db"// adjust path based on your setup
import { slugify } from "@/lib/slugify"

export async function POST(req: Request) {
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

        const slug = slugify(name)

        const newLeader = await db.chapterLeader.create({
            data: {
                name,
                slug,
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

        return NextResponse.json({ success: true, data: newLeader }, { status: 201 })
    } catch (error) {
        console.error("Error:", error)
        return NextResponse.json({ success: false, message: "Something went wrong" }, { status: 500 })
    }
}
