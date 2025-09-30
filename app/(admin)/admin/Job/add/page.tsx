import React from "react";
import JobAddAdminForm from "./_components/JobAddAdminForm";

import { auth } from "@/lib/next-auth";
import { JobSubmission } from "@/actions/Job";

const AddJob = async () => {
  const session = await auth();
  return (
    <JobAddAdminForm creatorId={session?.user?.id!} action={JobSubmission} />
  );
};

export default AddJob;
