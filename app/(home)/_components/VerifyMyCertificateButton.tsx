"use client";

import { useRouter } from "next/navigation";
import React from "react";

const VerifyCertificateRedirectButton: React.FC = () => {
  const router = useRouter();

  return (
    <button className="signInbut">
      <a href="https://verify.soarx.me/" className="text-xl">
        Verify Certificate
      </a>
    </button>
  );
};

export default VerifyCertificateRedirectButton;
