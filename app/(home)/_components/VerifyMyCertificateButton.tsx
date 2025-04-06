"use client";

import { useRouter } from "next/navigation";
import React from "react";

const VerifyCertificateRedirectButton: React.FC = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/verifycertificate")}
      className="signInbut"
    >
        <a className="text-xl">Verify Certificate</a>
     
    </button>
  );
};

export default VerifyCertificateRedirectButton;
