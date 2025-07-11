import React from "react";

const BannerDsa = () => {
  return (
    <div className="w-full my-16">
      <div className="container mx-auto px-4">
        <div className="p-8 rounded-3xl flex flex-wrap bg-gradient-to-tr from-[#FAF0F1] to-[#F0F5FA] justify-between items-center gap-4">
          <h4 className="text-2xl font-bold text-black">Become a SoarX Campus Ambassador today!</h4>
          <button className="px-6 py-3 text-xl text-white rounded-lg bg-black font-medium hover:bg-gray-800 transition-colors">
            Apply now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BannerDsa;
