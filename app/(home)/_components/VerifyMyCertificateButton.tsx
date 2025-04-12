"use client";

import { useRouter } from "next/navigation";
import React from "react";

const VerifyCertificateRedirectButton: React.FC = () => {
  const router = useRouter();
  
  // hello
  return (
    <button
   
      className="signInbut"
    >
        <a href="https://verify.campuscode.in/" className="text-xl">Verify Certificate</a>
     
    </button>
  );
};

export default VerifyCertificateRedirectButton;
