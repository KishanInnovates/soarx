import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const jobRoleParam = searchParams.get("jobRole");

    const where: any = {};

  if (jobRoleParam && typeof jobRoleParam === "string") {
  const jobRoles = jobRoleParam
    .split(",")
    .map(role => role.trim().toLowerCase())
    .filter(role => role !== "");

  if (jobRoles.length > 0) {
    where.OR = jobRoles.map(role => ({
      jobRole: {
        contains: role,
        mode: "insensitive", // case-insensitive anyway, but good to be safe
      },
    }));
  }
}
    const jobs = await db.job.findMany({
      where,
      orderBy: { updatedAt: "desc" },
    });

    return NextResponse.json(jobs, { status: 200 });
  } catch (error) {
    console.error("[JOBS_GET_ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch jobs" },
      { status: 500 }
    );
  }
}
