"use server";
import { db } from "@/lib/db";
import { JobSchema } from "@/schema/JobSchema";
import { revalidatePath } from "next/cache";

export const JobSubmission = async (data: JobSchema) => {
  try {
    // Remove id and updatedAt from data as they're not needed for creation
    const { id, updatedAt, ...jobData } = data;
    
    await db.job.create({
      data: jobData as any,
    });
    revalidatePath("/admin/Job");
    revalidatePath("/admin/jobsAdmin");
    revalidatePath("/admin/Job/add");
    revalidatePath("/admin");
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const editJob = async (data: JobSchema) => {
  try {
    if (!data.id) {
      throw new Error("Job ID is required for editing");
    }
    
    // Remove id and updatedAt from data as they're not needed for update
    const { id, updatedAt, ...jobData } = data;
    
    await db.job.update({
      where: {
        id: id,
      },
      data: jobData as any,
    });
    revalidatePath("/admin/Job");
    revalidatePath("/admin/jobsAdmin");
    revalidatePath("/jobs");
    revalidatePath(`/jobs/${id}`);
  } catch (err) {
    console.error(err);
    throw err;
  }
};

export const deleteJob = async (id: string) => {
  try {
    await db.job.delete({
      where: {
        id,
      },
    });
    revalidatePath("/admin/Job");
    revalidatePath("/admin/jobsAdmin");
    revalidatePath("/jobs");
  } catch (err) {
    console.error(err);
    throw err;
  }
};