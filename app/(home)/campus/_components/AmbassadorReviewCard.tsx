import React from 'react'
import Image from 'next/image'
import { CgProfile } from 'react-icons/cg'
function AmbassadorReviewCard({ name, imageURL, position, review }: { name: string, imageURL: string, position: string, review: string }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 md:p-8">
      {/* Image and Name Section */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
        <div className="relative w-20 h-20 md:w-24 md:h-24">
          <Image
            src={imageURL}
            alt={name}
            fill
            className="rounded-full object-cover border-4 border-[#5bcae6]"
          />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-semibold text-gray-600 dark:text-[#5bcae6]">{name}</h2>
          <h6 className="text-gray-600 dark:text-gray-300 mt-1">{position}</h6>
        </div>
      </div>

      {/* Review Section */}
      <div className="relative">
        <div className="absolute -left-2 top-0 bottom-0 w-1 bg-[#5bcae6] rounded-full"></div>
        <p className="pl-4 text-gray-700 dark:text-gray-200 leading-relaxed">
          {review}
        </p>
      </div>
    </div>
  )
}

export default AmbassadorReviewCard