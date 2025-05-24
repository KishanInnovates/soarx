import Image from "next/image";
import React from "react";

const CertificateOfCompletion = () => {
  return (
    <div className="max-w-[800px] myfonts mb-28 mx-8 md:max-w-[1200px] lg:max-w-[1600px]">
      {/* ✅ Grid layout with vertical centering on lg screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10">
        
        <div className="flex items-center justify-center h-full">
  <div className="text-left space-y-6 max-w-[1375px] mx-auto">
  <p className="text-[22px] sm:text-[28px] lg:text-[36px] font-semibold leading-snug">
    Also, Get a Signed
  </p>
  <p className="text-[22px] sm:text-[28px] lg:text-[36px] font-semibold leading-snug">
    Certificate on successful
  </p>
  <p className="text-[22px] sm:text-[28px] lg:text-[36px] font-semibold leading-snug">
    Completion of the
  </p>
  <p className="text-[22px] sm:text-[28px] lg:text-[36px] font-semibold leading-snug">
    Program.
  </p>
</div>
</div>

        
        {/* ✅ RIGHT COLUMN — Certificate Image */}
        <div>
          <Image
            src="/images/Priyanshu Sharma - Completion Certificate.png"
            alt="Certificate of Completion"
            width={200}
            height={200}
            layout="responsive"
            className="rounded-xl shadow-xl shadow-gray-400"
          />
        </div>

      </div>
    </div>
  );
};

export default CertificateOfCompletion;
