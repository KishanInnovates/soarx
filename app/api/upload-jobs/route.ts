// app/api/upload-jobs/route.ts
import { NextRequest, NextResponse } from "next/server"
import { parse } from "csv-parse/sync"
import { db } from "@/lib/db"

export async function POST(req: NextRequest) {
    try {
        // const formData = await req.formData()
        // const file = formData.get("file") as File

        // if (!file) {
        //     return NextResponse.json({ error: "CSV file not found." }, { status: 400 })
        // }

        // const csvText = await file.text()
        // const records = parse(csvText, {
        //     columns: true,
        //     skip_empty_lines: true,
        //     trim: true,
        // })

        // const jobs = records.map((job: any) => ({
        //     id: job.id?.toString(),
        //     site: job.site || null,
        //     jobUrl: job.job_url || null,
        //     jobUrlDirect: job.job_url_direct || null,
        //     title: job.title || null,
        //     company: job.company || null,
        //     location: job.location || null,
        //     datePosted: job.date_posted ? new Date(job.date_posted).toISOString() : null,
        //     jobType: job.job_type || null,
        //     salarySource: job.salary_source || null,
        //     interval: job.interval || null,
        //     minAmount: job.min_amount ? parseFloat(job.min_amount) : null,
        //     maxAmount: job.max_amount ? parseFloat(job.max_amount) : null,
        //     currency: job.currency || null,
        //     isRemote: job.is_remote?.toLowerCase() === "true",
        //     jobLevel: job.job_level || null,
        //     jobFunction: job.job_function || null,
        //     listingType: job.listing_type || null,
        //     emails: job.emails || null,
        //     description: job.description || null,
        //     companyIndustry: job.company_industry || null,
        //     companyUrl: job.company_url || null,
        //     companyLogo: job.company_logo || null,
        //     companyUrlDirect: job.company_url_direct || null,
        //     companyAddresses: job.company_addresses || null,
        //     companyNumEmployees: job.company_num_employees || null,
        //     companyRevenue: job.company_revenue || null,
        //     companyDescription: job.company_description || null,
        //     skills: job.skills || null,
        //     experienceRange: job.experience_range || null,
        //     companyRating: job.company_rating ? parseFloat(job.company_rating) : null,
        //     companyReviewsCount: job.company_reviews_count ? parseInt(job.company_reviews_count) : null,
        //     vacancyCount: job.vacancy_count ? parseInt(job.vacancy_count) : null,
        //     workFromHomeType: job.work_from_home_type || null,
        // }))

        // // Now cast jobs as JobCreateManyInput[]
        // await db.job.createMany({
        //     data: jobs as any, // safe here because we're matching JobCreateManyInput
        //     skipDuplicates: true,
        // })

        return NextResponse.json({ message: "Jobs uploaded successfully." })
    } catch (err) {
        console.error("Upload Error:", err)
        return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
    }
}
